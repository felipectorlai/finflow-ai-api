import express from "express";
import cors from "cors";
import { authMiddleware } from "./middlewares/auth.middleware";
import { authRoutes } from "./modules/auth/auth.routes";
import { budgetRoutes } from "./modules/budgets/budget.routes";
import { userRoutes } from "./modules/users/user.routes";
import { categoryRoutes } from "./modules/categories/category.routes";
import { transactionRoutes } from "./modules/transactions/transaction.routes";
import { parserRoutes } from "./modules/parser/parser.routes";
import { dashboardRoutes } from "./modules/dashboard/dashboard.routes";
import { swaggerUi, swaggerSpec } from "./docs/swagger";

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/auth", authRoutes);
app.use("/budgets", authMiddleware, budgetRoutes);
app.use("/users", userRoutes);


app.use(
    "/categories",
    authMiddleware,
    categoryRoutes,
);

app.use(
    "/transactions",
    authMiddleware,
    transactionRoutes,
);

app.use(
    "/parser",
    authMiddleware,
    parserRoutes,
);

app.use(
    "/dashboard",
    authMiddleware,
    dashboardRoutes,
);

export { app };