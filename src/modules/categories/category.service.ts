import { prisma } from "../../database/prisma";

export class CategoryService {
  async create(name: string, userId: string) {
    if (!name?.trim()) {
      throw new Error("Category name is required");
    }

    const userExists = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!userExists) {
      throw new Error("User not found");
    }

    const categoryExists = await prisma.category.findFirst({
      where: {
        name,
        userId,
      },
    });

    if (categoryExists) {
      throw new Error("Category already exists");
    }

    const category = await prisma.category.create({
      data: {
        name,
        userId,
      },
    });

    return category;
  }

  async delete(id: string) {
    await prisma.category.delete({
      where: {
        id,
      },
    });
  }

  async findAll() {
    return prisma.category.findMany({
      include: {
        user: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findByUserId(userId: string) {
    return prisma.category.findMany({
      where: {
        userId,
      },
      orderBy: {
        name: "asc",
      },
    });
  }
}
