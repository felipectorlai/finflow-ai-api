import { TransactionType } from "@prisma/client";
import { prisma } from "../../database/prisma";
import { TransactionService } from "../transactions/transaction.service";

export class ParserService {
    private parseAmount(value: string) {
        const normalizedValue = value.replace(",", ".");
        const amount = Number(normalizedValue);

        if (Number.isNaN(amount) || amount <= 0) {
            return null;
        }

        return amount;
    }

    async parse(message: string, userId: string) {
        if (!message?.trim()) {
            throw new Error("Message is required");
        }

        const parts = message.trim().split(/\s+/);

        const amountIndex = parts.findIndex(
            (part) => this.parseAmount(part) !== null,
        );

        if (amountIndex === -1) {
            throw new Error("Amount not found");
        }

        const amount = this.parseAmount(parts[amountIndex]);

        if (!amount) {
            throw new Error("Invalid amount");
        }

        const textParts = parts.filter(
            (_, index) => index !== amountIndex,
        );

        const categoryText = textParts[0];

        if (!categoryText?.trim()) {
            throw new Error("Category not found");
        }

        const description = textParts
            .slice(1)
            .join(" ")
            .trim();

        const category = await prisma.category.findFirst({
            where: {
                userId,
                name: {
                    equals: categoryText,
                    mode: "insensitive",
                },
            },
        });

        if (!category) {
            throw new Error("Category not found");
        }

        const transactionService = new TransactionService();

        const transaction = await transactionService.create(
            amount,
            description || message,
            category.type as TransactionType,
            userId,
            category.id,
        );

        return transaction;
    }
}