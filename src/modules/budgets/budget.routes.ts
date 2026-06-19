import { Router } from "express";
import { BudgetController } from "./budget.controller";

const budgetRoutes = Router();

const budgetController = new BudgetController();

budgetRoutes.post("/", (req, res) => {
    return budgetController.create(req, res);
});

budgetRoutes.get("/", (req, res) => {
    return budgetController.findAll(req, res);
});

budgetRoutes.patch("/:id", (req, res) => {
    return budgetController.update(req, res);
});

budgetRoutes.delete("/:id", (req, res) => {
    return budgetController.delete(req, res);
});

export { budgetRoutes };