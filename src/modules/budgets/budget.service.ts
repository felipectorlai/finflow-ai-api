import { prisma } from "../../database/prisma";

export class BudgetService {
    async create(
        amount: number,
        userId: string,
        categoryId: string,
    ) {
        if (amount <= 0) {
            throw new Error("Amount must be greater than zero");
        }

        const category = await prisma.category.findFirst({
            where: {
                id: categoryId,
                userId,
            },
        });

        if (!category) {
            throw new Error("Category not found");
        }

        const budgetExists = await prisma.budget.findFirst({
            where: {
                userId,
                categoryId,
            },
        });

        if (budgetExists) {
            throw new Error("Budget already exists for this category");
        }

        return prisma.budget.create({
            data: {
                amount,
                userId,
                categoryId,
            },
        });
    }

    async findAll(userId: string) {
        return prisma.budget.findMany({
            where: {
                userId,
            },
            include: {
                category: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
    }

    async update(
        id: string,
        userId: string,
        data: {
            amount?: number;
            categoryId?: string;
        },
    ) {
        const budget = await prisma.budget.findFirst({
            where: {
                id,
                userId,
            },
        });

        if (!budget) {
            throw new Error("Budget not found");
        }

        if (data.amount !== undefined && !(Number(data.amount) > 0)) {
            throw new Error("Amount must be greater than zero");
        }

        if (
            data.categoryId !== undefined &&
            data.categoryId !== budget.categoryId
        ) {
            const category = await prisma.category.findFirst({
                where: {
                    id: data.categoryId,
                    userId,
                },
            });

            if (!category) {
                throw new Error("Category not found");
            }

            const budgetExists = await prisma.budget.findFirst({
                where: {
                    userId,
                    categoryId: data.categoryId,
                },
            });

            if (budgetExists) {
                throw new Error("Budget already exists for this category");
            }
        }

        return prisma.budget.update({
            where: {
                id,
            },
            data: {
                ...(data.amount !== undefined && { amount: Number(data.amount) }),
                ...(data.categoryId !== undefined && { categoryId: data.categoryId }),
            },
            include: {
                category: true,
            },
        });
    }

    async delete(id: string, userId: string) {
        const budget = await prisma.budget.findFirst({
            where: {
                id,
                userId,
            },
        });

        if (!budget) {
            throw new Error("Budget not found");
        }

        await prisma.budget.delete({
            where: {
                id,
            },
        });
    }
}