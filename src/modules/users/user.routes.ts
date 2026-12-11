import { Router } from "express";
import { UserController } from "./user.controller";
import { meRoutes } from "./routes/me";
import { env } from "../../config/env";
import { authRateLimit } from "../../middlewares/rate-limit.middleware";

const userRoutes = Router();

const userController = new UserController();

userRoutes.use("/me", meRoutes);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create user
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserRequest'
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       403:
 *         description: Signup is closed (ALLOW_SIGNUP=false)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
userRoutes.post("/", authRateLimit, (req, res) => {
  if (!env.allowSignup) {
    return res.status(403).json({
      message: "Signup is closed",
    });
  }

  return userController.create(req, res);
});

export { userRoutes };