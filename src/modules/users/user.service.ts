import { prisma } from '../../database/prisma';

export class UserService {
  async create(name: string, email: string) {
    const userAlreadyExists = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (userAlreadyExists) {
      throw new Error('User already exists');
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
      },
    });

    return user;
  }

  async findAll() {
    return prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}