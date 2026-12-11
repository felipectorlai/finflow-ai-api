import { Request, Response } from "express";
import { DashboardService } from "./dashboard.service";

import { isPeriod } from "../../utils/period";

export class DashboardController {
    async summary(request: Request, response: Response) {
        const userId = request.userId;

        const period = String(request.query.period || "month");

        if (!isPeriod(period)) {
            return response.status(400).json({
                message: "Invalid period. Use week, month or year",
            });
        }

        const dashboardService = new DashboardService();

        const data = await dashboardService.getSummary(
            userId,
            period,
        );

        return response.json(data);
    }
}