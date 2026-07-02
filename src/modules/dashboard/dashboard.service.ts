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

  private getBudgetMessage(
    status: BudgetStatus,
    percentageUsed: number | null,
    remaining: number | null,
  ) {
    if (status === "no_budget") {
      return "No budget defined for this category.";
    }

    if (status === "exceeded") {
      return `Budget exceeded by R$ ${Math.abs(
        remaining ?? 0,
      ).toFixed(2)}.`;
    }

    if (status === "warning") {
      return `You have used ${percentageUsed}% of your budget.`;
    }

    return "You are within budget.";
  }

  async getSummary(userId: string, period: Period) {
    const startDate = this.getStartDate(period);
    const previousStartDate =
      this.getPreviousStartDate(period);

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

    const previousTransactions =
      await prisma.transaction.findMany({
        where: {
          userId,
          createdAt: {
            gte: previousStartDate,
            lt: startDate,
          },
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

    const previousExpense =
      previousTransactions
        .filter(
          (transaction) =>
            transaction.type === TransactionType.EXPENSE,
        )
        .reduce(
          (total, transaction) =>
            total + Number(transaction.amount),
          0,
        );

    const expenseDifference =
      totalExpense - previousExpense;

    const expensePercentage =
      previousExpense > 0
        ? Number(
          (
            (expenseDifference / previousExpense) *
            100
          ).toFixed(2),
        )
        : null;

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

      const message = this.getBudgetMessage(
        status,
        percentageUsed,
        remaining,
      );

      return {
        ...category,
        budget,
        remaining,
        percentageUsed,
        status,
        message,
      };
    });

    return {
      period,
      startDate,
      totalIncome,
      totalExpense,
      balance,

      expenseTrend: {
        current: totalExpense,
        previous: previousExpense,
        difference: expenseDifference,
        percentage: expensePercentage,
      },

      totalTransactions: transactions.length,
      categories,
    };
  }

  private getPreviousStartDate(period: Period) {
    const now = new Date();

    if (period === "week") {
      const startDate = this.getStartDate("week");

      const previous = new Date(startDate);
      previous.setDate(previous.getDate() - 7);

      return previous;
    }

    if (period === "month") {
      return new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        1,
      );
    }

    return new Date(
      now.getFullYear() - 1,
      0,
      1,
    );
  }
}