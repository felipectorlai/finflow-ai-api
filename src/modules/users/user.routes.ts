import { Router } from 'express';
import { UserController } from './user.controller';

const userRoutes = Router();

const userController = new UserController();

userRoutes.post('/', (req, res) => {
  return userController.create(req, res);
});

userRoutes.get('/', (req, res) => {
  return userController.findAll(req, res);
});

export { userRoutes };