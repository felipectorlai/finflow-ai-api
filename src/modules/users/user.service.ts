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

  async create(name: string, email: string, password: string) {
    if (!name?.trim()) {
      throw new Error("Name is required");
    }

    if (!email?.trim()) {
      throw new Error("Email is required");
    }

    if (!password?.trim()) {
      throw new Error("Password is required");
    }

    const userAlreadyExists = await prisma.user.findUnique({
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

    return this.toResponse(user);
  }

  async findAll() {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return users.map(this.toResponse);
  }
}