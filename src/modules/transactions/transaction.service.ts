import { prisma } from "../../database/prisma";

export class TransactionService {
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

  async findAll(userId: string) {
    return prisma.transaction.findMany({
      where: {
        userId,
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
