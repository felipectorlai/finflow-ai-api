import { prisma } from "../../database/prisma";

export class UserService {
  async create(name: string, email: string) {
    if (!name?.trim()) {
      throw new Error("Name is required");
    }

    if (!email?.trim()) {
      throw new Error("Email is required");
    }

    const userAlreadyExists = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (userAlreadyExists) {
      throw new Error("Email already exists");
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
        createdAt: "desc",
      },
    });
  }
}
