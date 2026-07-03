import { Router } from "express";
import { DashboardController } from "./dashboard.controller";

const dashboardRoutes = Router();

const dashboardController = new DashboardController();

/**
 * @swagger
 * /dashboard:
 *   get:
 *     summary: Get dashboard summary
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         required: false
 *         schema:
 *           type: string
 *           enum:
 *             - week
 *             - month
 *             - year
 *         description: Dashboard period filter
 *     responses:
 *       200:
 *         description: Dashboard summary returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DashboardSummary'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
dashboardRoutes.get("/", (req, res) => {
  return dashboardController.summary(req, res);
});

export { dashboardRoutes };