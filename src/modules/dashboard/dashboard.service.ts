import { TransactionType } from "@prisma/client";
import { prisma } from "../../database/prisma";

type Period = "week" | "month" | "year";
type BudgetStatus = "no_budget" | "healthy" | "warning" | "exceeded";

export class DashboardService {
  private getStartDate(period: Period) {
    const now = new Date();

    if (period === "week") {
      const day = now.getDay();
      const diff = day === 0 ? 6 : day - 1;

      const startDate = new Date(now);
      startDate.setDate(now.getDate() - diff);
      startDate.setHours(0, 0, 0, 0);

      return startDate;
    }

    if (period === "month") {
      return new Date(now.getFullYear(), now.getMonth(), 1);
    }

    return new Date(now.getFullYear(), 0, 1);
  }

  private getBudgetStatus(
    budget: number | null,
    percentageUsed: number | null,
  ): BudgetStatus {
    if (budget === null || percentageUsed === null) {
      return "no_budget";
    }

    if (percentageUsed >= 100) {
      return "exceeded";
    }

    if (percentageUsed >= 80) {
      return "warning";
    }

    return "healthy";
  }

  async getSummary(userId: string, period: Period) {
    const startDate = this.getStartDate(period);

    const transactions = await prisma.transaction.findMany({
      where: {
        userId,
        createdAt: {
          gte: startDate,
        },
      },
      include: {
        category: true,
      },
    });

    const budgets = await prisma.budget.findMany({
      where: {
        userId,
      },
    });

    const incomeTransactions = transactions.filter(
      (transaction) => transaction.type === TransactionType.INCOME,
    );

    const expenseTransactions = transactions.filter(
      (transaction) => transaction.type === TransactionType.EXPENSE,
    );

    const totalIncome = incomeTransactions.reduce(
      (total, transaction) => total + Number(transaction.amount),
      0,
    );

    const totalExpense = expenseTransactions.reduce(
      (total, transaction) => total + Number(transaction.amount),
      0,
    );

    const balance = totalIncome - totalExpense;

    const budgetMap = new Map(
      budgets.map((budget) => [
        budget.categoryId,
        Number(budget.amount),
      ]),
    );

    const categoriesMap = new Map<
      string,
      {
        categoryId: string;
        name: string;
        total: number;
      }
    >();

    expenseTransactions.forEach((transaction) => {
      const categoryId = transaction.categoryId;
      const categoryName = transaction.category.name;
      const amount = Number(transaction.amount);

      const current = categoriesMap.get(categoryId);

      if (current) {
        current.total += amount;
      } else {
        categoriesMap.set(categoryId, {
          categoryId,
          name: categoryName,
          total: amount,
        });
      }
    });

    const categories = Array.from(categoriesMap.values()).map((category) => {
      const budget = budgetMap.get(category.categoryId) ?? null;

      const remaining =
        budget !== null ? budget - category.total : null;

      const percentageUsed =
        budget !== null
          ? Number(((category.total / budget) * 100).toFixed(2))
          : null;

      const status = this.getBudgetStatus(budget, percentageUsed);

      return {
        ...category,
        budget,
        remaining,
        percentageUsed,
        status,
      };
    });

    return {
      period,
      startDate,
      totalIncome,
      totalExpense,
      balance,
      totalTransactions: transactions.length,
      categories,
    };
  }
}