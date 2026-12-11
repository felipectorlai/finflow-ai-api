import { env } from "./config/env";
import express from "express";
import cors from "cors";
import helmet from "helmet";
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

// Render, Fly and similar hosts sit behind one proxy: use its client IP for rate limits.
app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigins,
    credentials: true,
  }),
);

app.use(express.json({ limit: "100kb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

if (env.enableDocs) {
  app.use(
    "/api-docs",
    helmet({ contentSecurityPolicy: false }),
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec),
  );
}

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
