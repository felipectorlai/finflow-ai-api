import { TransactionType } from "@prisma/client";
import { prisma } from "../../database/prisma";
import {
  getPeriodRange,
  parseTransactionDate,
  Period,
} from "../../utils/period";

export class TransactionService {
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
    date?: unknown,
  ) {
    if (!(Number(amount) > 0)) {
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
        date: parseTransactionDate(date),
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
      date?: unknown;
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

    if (data.amount !== undefined && !(Number(data.amount) > 0)) {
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
      data: {
        amount: data.amount,
        description: data.description,
        type: data.type,
        categoryId: data.categoryId,
        date: parseTransactionDate(data.date),
      },
    });
  }

  async findAll(
    userId: string,
    period?: Period,
    type?: TransactionType,
  ) {
    const range = period ? getPeriodRange(period) : undefined;

    return prisma.transaction.findMany({
      where: {
        userId,
        ...(type && {
          type,
        }),
        ...(range && {
          date: {
            gte: range.start,
            lt: range.end,
          },
        }),
      },
      include: {
        category: true,
      },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
    });
  }
}