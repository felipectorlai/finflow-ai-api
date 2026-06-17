import { Request, Response } from 'express';
import { TransactionService } from './transaction.service';

export class TransactionController {
  async create(
    request: Request,
    response: Response,
  ) {
    try {
      const {
        amount,
        description,
        categoryId,
      } = request.body;

      const userId = request.userId;
      const transactionService =
        new TransactionService();

      const transaction =
        await transactionService.create(
          amount,
          description,
          userId,
          categoryId,
        );

      return response
        .status(201)
        .json(transaction);
    } catch (error) {
      return response.status(400).json({
        message: (error as Error).message,
      });
    }
  }

  async delete(
    request: Request,
    response: Response,
  ) {
    const id = String(request.params.id);

    const transactionService =
      new TransactionService();

    await transactionService.delete(id);

    return response.status(204).send();
  }

  async update(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const id = String(request.params.id);

    const {
      amount,
      description,
      categoryId,
    } = request.body;

    const transactionService =
      new TransactionService();

    const transaction =
      await transactionService.update(
        id,
        {
          amount,
          description,
          categoryId,
        },
      );

    return response.json(transaction);
  }

  async findByUserId(
    request: Request,
    response: Response,
  ) {
    const userId = String(
      request.params.userId,
    );

    const transactionService =
      new TransactionService();

    const transactions =
      await transactionService.findByUserId(
        userId,
      );

    return response.json(transactions);
  }

  async findAll(
    request: Request,
    response: Response,
  ) {
    const transactionService =
      new TransactionService();

    const transactions =
      await transactionService.findAll();

    return response.json(transactions);
  }
}