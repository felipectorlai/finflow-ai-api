import { Request, Response } from 'express';
import { UserService } from './user.service';
import { env } from '../../config/env';

export class UserController {
  async create(request: Request, response: Response) {
    if (!env.allowSignup) {
      return response.status(403).json({
        message: "Signup is closed",
      });
    }

    try {
      const { name, email, password } = request.body;

      const userService = new UserService();

      const user = await userService.create(name, email, password);

      return response.status(201).json(user);
    } catch (error) {
      return response.status(400).json({
        message: (error as Error).message,
      });
    }
  }

  async me(request: Request, response: Response) {
    try {
      const userService = new UserService();

      const user = await userService.me(request.userId);

      return response.json(user);
    } catch (error) {
      return response.status(400).json({
        message: (error as Error).message,
      });
    }
  }
}