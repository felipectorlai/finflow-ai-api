import { Request, Response } from "express";
import { AuthService } from "./auth.service";

export class AuthController {
    async login(request: Request, response: Response) {
        try {
            const { email, password } = request.body;

            const authService = new AuthService();

            const data = await authService.login(
                email,
                password,
            );

            return response.json(data);
        } catch (error) {
            return response.status(400).json({
                message: (error as Error).message,
            });
        }
    }

    async refresh(request: Request, response: Response) {
        try {
            const { refreshToken } = request.body;

            const authService = new AuthService();

            const data = await authService.refresh(
                refreshToken,
            );

            return response.json(data);
        } catch (error) {
            return response.status(400).json({
                message: (error as Error).message,
            });
        }
    }

    async logout(request: Request, response: Response) {
        try {
            const { refreshToken } = request.body;

            const authService = new AuthService();

            const data = await authService.logout(
                refreshToken,
            );

            return response.json(data);
        } catch (error) {
            return response.status(400).json({
                message: (error as Error).message,
            });
        }
    }
}