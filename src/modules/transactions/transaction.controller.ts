import { TransactionType } from "@prisma/client";
import { Request, Response } from "express";
import { TransactionService } from "./transaction.service";

type Period = "week" | "month" | "year";

export class TransactionController {
  async create(request: Request, response: Response) {
    try {
      const {
        amount,
        description,
        type,
        categoryId,
      } = request.body;

      const userId = request.userId;
      const transactionService = new TransactionService();

      const transaction = await transactionService.create(
        amount,
        description,
        type || TransactionType.EXPENSE,
        userId,
        categoryId,
      );

      return response.status(201).json(transaction);
    } catch (error) {
      return response.status(400).json({
        message: (error as Error).message,
      });
    }
  }

  async delete(request: Request, response: Response) {
    try {
      const id = String(request.params.id);
      const userId = request.userId;

      const transactionService = new TransactionService();

      await transactionService.delete(id, userId);

      return response.status(204).send();
    } catch (error) {
      return response.status(400).json({
        message: (error as Error).message,
      });
    }
  }

  async update(
    request: Request,
    response: Response,
  ): Promise<Response> {
    try {
      const id = String(request.params.id);
      const userId = request.userId;

      const {
        amount,
        description,
        type,
        categoryId,
      } = request.body;

      const transactionService = new TransactionService();

      const transaction = await transactionService.update(
        id,
        userId,
        {
          amount,
          description,
          type,
          categoryId,
        },
      );

      return response.json(transaction);
    } catch (error) {
      return response.status(400).json({
        message: (error as Error).message,
      });
    }
  }

  async findAll(request: Request, response: Response) {
    const period = request.query.period
      ? String(request.query.period)
      : undefined;

    const type = request.query.type
      ? String(request.query.type)
      : undefined;

    if (
      period &&
      period !== "week" &&
      period !== "month" &&
      period !== "year"
    ) {
      return response.status(400).json({
        message: "Invalid period. Use week, month or year",
      });
    }

    if (
      type &&
      type !== TransactionType.INCOME &&
      type !== TransactionType.EXPENSE
    ) {
      return response.status(400).json({
        message: "Invalid transaction type. Use INCOME or EXPENSE",
      });
    }

    const transactionService = new TransactionService();

    const transactions = await transactionService.findAll(
      request.userId,
      period as Period | undefined,
      type as TransactionType | undefined,
    );

    return response.json(transactions);
  }
}