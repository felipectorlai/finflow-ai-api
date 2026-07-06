import { CategoryType } from "@prisma/client";
import { hash } from "bcrypt";
import { prisma } from "../../database/prisma";

export class UserService {
  private toResponse(user: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  }) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };
  }

  private getDefaultCategories(userId: string) {
    return [
      {
        name: "Salary",
        type: CategoryType.INCOME,
        userId,
      },
      {
        name: "Bills",
        type: CategoryType.EXPENSE,
        userId,
      },
      {
        name: "Leisure",
        type: CategoryType.EXPENSE,
        userId,
      },
      {
        name: "Investments",
        type: CategoryType.EXPENSE,
        userId,
      },
      {
        name: "Transport",
        type: CategoryType.EXPENSE,
        userId,
      },
      {
        name: "Market",
        type: CategoryType.EXPENSE,
        userId,
      },
    ];
  }

  async create(
    name: string,
    email: string,
    password: string,
  ) {
    if (!name?.trim()) {
      throw new Error("Name is required");
    }

    if (!email?.trim()) {
      throw new Error("Email is required");
    }

    if (!password?.trim()) {
      throw new Error("Password is required");
    }

    const userAlreadyExists =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    if (userAlreadyExists) {
      throw new Error("Email already exists");
    }

    const hashedPassword = await hash(password, 8);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    await prisma.category.createMany({
      data: this.getDefaultCategories(user.id),
    });

    return this.toResponse(user);
  }

  async me(userId: string) {
    if (!userId) {
      throw new Error("User ID is required");
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    return user;
  }

  async findAll() {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return users.map((user) =>
      this.toResponse(user),
    );
  }
}