import { Router } from "express";
import { authMiddleware } from "../../../middlewares/auth.middleware";
import { UserController } from "../user.controller";

const meRoutes = Router();

const userController = new UserController();

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Get authenticated user
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Authenticated user returned successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       400:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
meRoutes.get("/", authMiddleware, (req, res) => {
    return userController.me(req, res);
});

export { meRoutes };