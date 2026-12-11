import { Router } from "express";
import { CategoryController } from "./category.controller";

const categoryRoutes = Router();

const categoryController = new CategoryController();

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Create a category
 *     tags:
 *       - Categories
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCategoryRequest'
 *     responses:
 *       201:
 *         description: Category created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: Validation error
 */
categoryRoutes.post("/", (req, res) => {
  return categoryController.create(req, res);
});

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: List all categories
 *     tags:
 *       - Categories
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Categories returned successfully
 */
categoryRoutes.get("/", (req, res) => {
  return categoryController.findAll(req, res);
});

/**
 * @swagger
 * /categories/{id}:
 *   patch:
 *     summary: Update category (name and/or type)
 *     tags:
 *       - Categories
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCategoryRequest'
 *     responses:
 *       200:
 *         description: Category updated successfully
 *       400:
 *         description: Validation error
 */
categoryRoutes.patch("/:id", (req, res) => {
  return categoryController.update(req, res);
});

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Delete category
 *     tags:
 *       - Categories
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Category deleted successfully
 *       400:
 *         description: Validation error
 */
categoryRoutes.delete("/:id", (req, res) => {
  return categoryController.delete(req, res);
});

export { categoryRoutes };