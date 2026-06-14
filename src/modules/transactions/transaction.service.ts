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