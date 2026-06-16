import express from 'express';

import { authRoutes } from "./modules/auth/auth.routes";
import { categoryRoutes } from './modules/categories/category.routes';
import { dashboardRoutes } from './modules/dashboard/dashboard.routes';
import { transactionRoutes } from './modules/transactions/transaction.routes';
import { userRoutes } from './modules/users/user.routes';

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/categories', categoryRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/transactions', transactionRoutes);
app.use('/users', userRoutes);

export { app };