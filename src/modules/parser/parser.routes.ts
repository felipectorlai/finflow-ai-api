import { Router } from "express";
import { ParserController } from "./parser.controller";

const parserRoutes = Router();

const parserController = new ParserController();

/**
 * @swagger
 * /parser:
 *   post:
 *     summary: Parse a financial message and create a transaction
 *     tags:
 *       - Parser
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ParserRequest'
 *     responses:
 *       200:
 *         description: Message parsed and transaction created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
parserRoutes.post("/", (req, res) => {
    return parserController.parse(req, res);
});

export { parserRoutes };