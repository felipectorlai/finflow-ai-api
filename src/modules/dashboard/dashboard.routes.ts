import { Router } from 'express';
import { DashboardController } from './dashboard.controller';

const dashboardRoutes = Router();

const dashboardController =
  new DashboardController();

dashboardRoutes.get('/:userId', (req, res) => {
  return dashboardController.summary(
    req,
    res,
  );
});

export { dashboardRoutes };