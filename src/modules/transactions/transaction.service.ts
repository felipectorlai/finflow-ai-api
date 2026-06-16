import { prisma } from '../../database/prisma';

export class TransactionService {
  async create(
    amount: number,
    description: string | undefined,
    userId: string,
    categoryId: string,
  ) {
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
    return prisma.transaction.update({
      where: {
        id,
      },
      data,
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
        createdAt: 'desc',
      },
    });
  }

  async findAll() {
    return prisma.transaction.findMany({
      include: {
        user: true,
        category: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}