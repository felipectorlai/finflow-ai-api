import { CategoryType } from "@prisma/client";
import { Request, Response } from "express";
import { CategoryService } from "./category.service";

export class CategoryController {
  async create(request: Request, response: Response) {
    try {
      const { name, type } = request.body;
      const userId = request.userId;

      const categoryService = new CategoryService();

      const category = await categoryService.create(
        name,
        userId,
        type || CategoryType.EXPENSE,
      );

      return response.status(201).json(category);
    } catch (error) {
      return response.status(400).json({
        message: (error as Error).message,
      });
    }
  }

  async delete(request: Request, response: Response) {
    try {
      const id = String(request.params.id);

      const categoryService = new CategoryService();

      await categoryService.delete(id, request.userId);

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
  ) {
    try {
      const id = String(
        request.params.id,
      );

      const { name, type } = request.body;

      const categoryService =
        new CategoryService();

      const category =
        await categoryService.update(
          id,
          request.userId,
          { name, type },
        );

      return response.json(category);
    } catch (error) {
      return response.status(400).json({
        message: (error as Error).message,
      });
    }
  }

  async findAll(request: Request, response: Response) {
    const categoryService = new CategoryService();

    const categories = await categoryService.findAll(
      request.userId,
    );

    return response.json(categories);
  }
}