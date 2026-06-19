import { prisma } from "../../database/prisma";

type Period = "week" | "month" | "year";

export class TransactionService {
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

  async create(
    amount: number,
    description: string | undefined,
    userId: string,
    categoryId: string,
  ) {
    if (amount <= 0) {
      throw new Error("Amount must be greater than zero");
    }

    const category = await prisma.category.findFirst({
      where: {
        id: categoryId,
        userId,
      },
    });

    if (!category) {
      throw new Error("Category not found");
    }

    return prisma.transaction.create({
      data: {
        amount,
        description,
        userId,
        categoryId,
      },
    });
  }

  async delete(id: string, userId: string) {
    const transaction = await prisma.transaction.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!transaction) {
      throw new Error("Transaction not found");
    }

    await prisma.transaction.delete({
      where: {
        id,
      },
    });
  }

  async update(
    id: string,
    userId: string,
    data: {
      amount?: number;
      description?: string;
      categoryId?: string;
    },
  ) {
    const transaction = await prisma.transaction.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!transaction) {
      throw new Error("Transaction not found");
    }

    if (data.amount !== undefined && data.amount <= 0) {
      throw new Error("Amount must be greater than zero");
    }

    if (data.categoryId) {
      const category = await prisma.category.findFirst({
        where: {
          id: data.categoryId,
          userId,
        },
      });

      if (!category) {
        throw new Error("Category not found");
      }
    }

    return prisma.transaction.update({
      where: {
        id,
      },
      data,
    });
  }

  async findAll(userId: string, period?: Period) {
    return prisma.transaction.findMany({
      where: {
        userId,
        ...(period && {
          createdAt: {
            gte: this.getStartDate(period),
          },
        }),
      },
      include: {
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }
}
