import { Request, Response } from "express";
import { ParserService } from "./parser.service";

export class ParserController {
    async parse(
        request: Request,
        response: Response,
    ) {
        try {
            const { message } = request.body;

            const parserService =
                new ParserService();

            const result =
                await parserService.parse(
                    message,
                    request.userId,
                );

            return response.json(result);
        } catch (error) {
            return response.status(400).json({
                message: (error as Error).message,
            });
        }
    }
}