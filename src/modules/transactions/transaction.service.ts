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

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      throw new Error("Category not found");
    }

    const transaction = await prisma.transaction.create({
      data: {
        amount,
        description,
        userId,
        categoryId,
      },
    });

    return transaction;
  }

  async delete(id: string) {
    await prisma.transaction.delete({
      where: {
        id,
      },
    });
  }

  async update(
    id: string,
    data: {
      amount?: number;
      description?: string;
      categoryId?: string;
    },
  ) {
    const transaction = await prisma.transaction.findUnique({
      where: {
        id,
      },
    });

    if (!transaction) {
      throw new Error("Transaction not found");
    }

    return prisma.transaction.update({
      where: {
        id,
      },
      data,
    });
  }

  async findAll() {
    return prisma.transaction.findMany({
      include: {
        user: true,
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findByUserId(userId: string) {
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
