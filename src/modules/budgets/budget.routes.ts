import { Router } from "express";
import { BudgetController } from "./budget.controller";

const budgetRoutes = Router();

const budgetController = new BudgetController();

/**
 * @swagger
 * /budgets:
 *   post:
 *     summary: Create a budget
 *     tags:
 *       - Budgets
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateBudgetRequest'
 *     responses:
 *       201:
 *         description: Budget created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Budget'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
budgetRoutes.post("/", (req, res) => {
    return budgetController.create(req, res);
});

/**
 * @swagger
 * /budgets:
 *   get:
 *     summary: List budgets
 *     tags:
 *       - Budgets
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Budgets returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Budget'
 */
budgetRoutes.get("/", (req, res) => {
    return budgetController.findAll(req, res);
});

/**
 * @swagger
 * /budgets/{id}:
 *   patch:
 *     summary: Update budget
 *     tags:
 *       - Budgets
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Budget ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateBudgetRequest'
 *     responses:
 *       200:
 *         description: Budget updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Budget'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
budgetRoutes.patch("/:id", (req, res) => {
    return budgetController.update(req, res);
});

/**
 * @swagger
 * /budgets/{id}:
 *   delete:
 *     summary: Delete budget
 *     tags:
 *       - Budgets
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Budget ID
 *     responses:
 *       204:
 *         description: Budget deleted successfully
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
budgetRoutes.delete("/:id", (req, res) => {
    return budgetController.delete(req, res);
});

export { budgetRoutes };