import { Router } from 'express';
import { CategoryController } from './category.controller';

const categoryRoutes = Router();

const categoryController =
  new CategoryController();

categoryRoutes.post('/', (req, res) => {
  return categoryController.create(req, res);
});

categoryRoutes.get('/', (req, res) => {
  return categoryController.findAll(req, res);
});

categoryRoutes.delete(
  '/:id',
  (req, res) => {
    return categoryController.delete(
      req,
      res,
    );
  },
);

categoryRoutes.get(
  '/user/:userId',
  (req, res) => {
    return categoryController.findByUserId(
      req,
      res,
    );
  },
);

export { categoryRoutes };