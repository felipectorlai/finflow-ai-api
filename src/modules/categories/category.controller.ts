import { Request, Response } from 'express';
import { CategoryService } from './category.service';

export class CategoryController {
  async create(request: Request, response: Response) {
    try {
      const { name } = request.body;
      const userId = request.userId;
      const categoryService = new CategoryService();
      const category = await categoryService.create(
        name,
        userId,
      );

      return response.status(201).json(category);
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

    const categoryService =
      new CategoryService();

    await categoryService.delete(id);

    return response.status(204).send();
  }

  async findByUserId(
    request: Request,
    response: Response,
  ) {
    const userId = String(
      request.params.userId,
    );

    const categoryService =
      new CategoryService();

    const categories =
      await categoryService.findByUserId(
        userId,
      );

    return response.json(categories);
  }

  async findAll(
    request: Request,
    response: Response,
  ) {
    const categoryService = new CategoryService();

    const categories =
      await categoryService.findAll();

    return response.json(categories);
  }
}