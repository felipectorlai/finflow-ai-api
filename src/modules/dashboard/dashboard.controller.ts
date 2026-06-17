import { Request, Response } from 'express';
import { DashboardService } from './dashboard.service';

export class DashboardController {
    async summary(
        request: Request,
        response: Response,
    ) {
        const userId = request.userId;

        const dashboardService =
            new DashboardService();

        const data =
            await dashboardService.getSummary(
                userId,
            );

        return response.json(data);
    }
}