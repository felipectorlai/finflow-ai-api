import { TransactionType } from "@prisma/client";
import { prisma } from "../../database/prisma";
import { getPeriodRange, Period } from "../../utils/period";
type BudgetStatus = "no_budget" | "healthy" | "warning" | "exceeded";

export class DashboardService {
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
    const {
      start: startDate,
      end: endDate,
      previousStart: previousStartDate,
    } = getPeriodRange(period);

    const transactions = await prisma.transaction.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lt: endDate,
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
          date: {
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
      endDate,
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
}
