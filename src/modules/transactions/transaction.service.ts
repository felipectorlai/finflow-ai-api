import { TransactionType } from "@prisma/client";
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

  private validateTransactionType(type: TransactionType) {
    if (
      type !== TransactionType.INCOME &&
      type !== TransactionType.EXPENSE
    ) {
      throw new Error("Invalid transaction type");
    }
  }

  async create(
    amount: number,
    description: string | undefined,
    type: TransactionType,
    userId: string,
    categoryId: string,
  ) {
    if (amount <= 0) {
      throw new Error("Amount must be greater than zero");
    }

    this.validateTransactionType(type);

    const category = await prisma.category.findFirst({
      where: {
        id: categoryId,
        userId,
        type,
      },
    });

    if (!category) {
      throw new Error("Category not found for this transaction type");
    }

    return prisma.transaction.create({
      data: {
        amount,
        description,
        type,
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
      type?: TransactionType;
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

    if (data.type) {
      this.validateTransactionType(data.type);
    }

    const transactionType = data.type ?? transaction.type;
    const categoryId = data.categoryId ?? transaction.categoryId;

    const category = await prisma.category.findFirst({
      where: {
        id: categoryId,
        userId,
        type: transactionType,
      },
    });

    if (!category) {
      throw new Error("Category not found for this transaction type");
    }

    return prisma.transaction.update({
      where: {
        id,
      },
      data,
    });
  }

  async findAll(
    userId: string,
    period?: Period,
    type?: TransactionType,
  ) {
    return prisma.transaction.findMany({
      where: {
        userId,
        ...(type && {
          type,
        }),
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