import { prisma } from '../../database/prisma';

export class DashboardService {
  async getSummary(userId: string) {
    const transactions =
      await prisma.transaction.findMany({
        where: {
          userId,
        },
        include: {
          category: true,
        },
      });

    const totalSpent = transactions.reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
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
      const categoryName =
        transaction.category.name;

      const current =
        categoriesMap.get(categoryName);

      if (current) {
        current.total += Number(
          transaction.amount,
        );
      } else {
        categoriesMap.set(categoryName, {
          name: categoryName,
          total: Number(transaction.amount),
        });
      }
    });

    return {
      totalSpent,
      totalTransactions: transactions.length,
      categories: Array.from(
        categoriesMap.values(),
      ),
    };
  }
}