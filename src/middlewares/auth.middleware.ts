import { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";

type TokenPayload = {
    sub: string;
};

export function authMiddleware(
    request: Request,
    response: Response,
    next: NextFunction,
) {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
        return response.status(401).json({
            message: "Token is missing",
        });
    }

    const [, token] = authHeader.split(" ");

    if (!token) {
        return response.status(401).json({
            message: "Token is missing",
        });
    }

    try {
        const decoded = verify(
            token,
            process.env.JWT_SECRET as string,
        ) as TokenPayload;

        request.userId = decoded.sub;

        return next();
    } catch {
        return response.status(401).json({
            message: "Invalid token",
        });
    }
}