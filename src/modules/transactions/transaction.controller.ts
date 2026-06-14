import { Request, Response } from 'express';
import { TransactionService } from './transaction.service';

export class TransactionController {
  async create(request: Request, response: Response) {
    try {
      const {
        amount,
        description,
        userId,
        categoryId,
      } = request.body;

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