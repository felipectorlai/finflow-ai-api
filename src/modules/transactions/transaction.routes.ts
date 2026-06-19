import { Router } from "express";
import { TransactionController } from "./transaction.controller";

const transactionRoutes = Router();

const transactionController = new TransactionController();

transactionRoutes.post("/", (req, res) => {
  return transactionController.create(req, res);
});

transactionRoutes.get("/", (req, res) => {
  return transactionController.findAll(req, res);
});

transactionRoutes.patch("/:id", (req, res) => {
  return transactionController.update(req, res);
});

transactionRoutes.delete("/:id", (req, res) => {
  return transactionController.delete(req, res);
});

export { transactionRoutes };
