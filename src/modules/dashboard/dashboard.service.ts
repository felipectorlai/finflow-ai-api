import { prisma } from "../../database/prisma";

type Period = "week" | "month" | "year";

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

    const totalSpent = transactions.reduce(
      (total, transaction) => total + Number(transaction.amount),
      0,
    );

    const categoriesMap = new Map<
      string,
      {
        name: string;
        total: number;
      }
    >();

    transactions.forEach((transaction) => {
      const categoryName = transaction.category.name;

      const current = categoriesMap.get(categoryName);

      if (current) {
        current.total += Number(transaction.amount);
      } else {
        categoriesMap.set(categoryName, {
          name: categoryName,
          total: Number(transaction.amount),
        });
      }
    });

    return {
      period,
      startDate,
      totalSpent,
      totalTransactions: transactions.length,
      categories: Array.from(categoriesMap.values()),
    };
  }
}
