import { Request, Response } from "express";
import { DashboardService } from "./dashboard.service";

type Period = "week" | "month" | "year";

export class DashboardController {
    async summary(request: Request, response: Response) {
        const userId = request.userId;

        const period = String(
            request.query.period || "month",
        ) as Period;

        if (
            period !== "week" &&
            period !== "month" &&
            period !== "year"
        ) {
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