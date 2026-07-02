import { CategoryType } from "@prisma/client";
import { prisma } from "../../database/prisma";

export class CategoryService {
  private validateCategoryType(type: CategoryType) {
    if (
      type !== CategoryType.INCOME &&
      type !== CategoryType.EXPENSE
    ) {
      throw new Error("Invalid category type");
    }
  }

  async create(
    name: string,
    userId: string,
    type: CategoryType = CategoryType.EXPENSE,
  ) {
    if (!name?.trim()) {
      throw new Error("Category name is required");
    }

    this.validateCategoryType(type);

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

    return prisma.category.create({
      data: {
        name,
        type,
        userId,
      },
    });
  }

  async delete(id: string, userId: string) {
    const category = await prisma.category.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!category) {
      throw new Error("Category not found");
    }

    await prisma.category.delete({
      where: {
        id,
      },
    });
  }

  async update(
    id: string,
    userId: string,
    name: string,
  ) {
    if (!name?.trim()) {
      throw new Error("Category name is required");
    }

    const category = await prisma.category.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!category) {
      throw new Error("Category not found");
    }

    const categoryExists =
      await prisma.category.findFirst({
        where: {
          name,
          userId,
          NOT: {
            id,
          },
        },
      });

    if (categoryExists) {
      throw new Error(
        "Category already exists",
      );
    }

    return prisma.category.update({
      where: {
        id,
      },
      data: {
        name,
      },
    });
  }

  async findAll(userId: string) {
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