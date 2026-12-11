import { Request, Response } from "express";
import { BudgetService } from "./budget.service";

export class BudgetController {
    async create(request: Request, response: Response) {
        try {
            const { amount, categoryId } = request.body;

            const budgetService = new BudgetService();

            const budget = await budgetService.create(
                amount,
                request.userId,
                categoryId,
            );

            return response.status(201).json(budget);
        } catch (error) {
            return response.status(400).json({
                message: (error as Error).message,
            });
        }
    }

    async findAll(request: Request, response: Response) {
        const budgetService = new BudgetService();

        const budgets = await budgetService.findAll(
            request.userId,
        );

        return response.json(budgets);
    }

    async update(request: Request, response: Response) {
        try {
            const id = String(request.params.id);
            const { amount, categoryId } = request.body;

            const budgetService = new BudgetService();

            const budget = await budgetService.update(
                id,
                request.userId,
                {
                    amount,
                    categoryId,
                },
            );

            return response.json(budget);
        } catch (error) {
            return response.status(400).json({
                message: (error as Error).message,
            });
        }
    }

    async delete(request: Request, response: Response) {
        try {
            const id = String(request.params.id);

            const budgetService = new BudgetService();

            await budgetService.delete(id, request.userId);

            return response.status(204).send();
        } catch (error) {
            return response.status(400).json({
                message: (error as Error).message,
            });
        }
    }
}