import { randomUUID } from "crypto";
import { compare } from "bcrypt";
import { sign, verify } from "jsonwebtoken";
import { prisma } from "../../database/prisma";

type RefreshTokenPayload = {
    sub: string;
    jti: string;
};

export class AuthService {
    private getJwtSecret() {
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT secret is not configured");
        }

        return secret;
    }

    private getRefreshTokenSecret() {
        const secret = process.env.REFRESH_TOKEN_SECRET;

        if (!secret) {
            throw new Error("Refresh token secret is not configured");
        }

        return secret;
    }

    private generateAccessToken(userId: string) {
        return sign(
            {
                id: userId,
            },
            this.getJwtSecret(),
            {
                subject: userId,
                expiresIn: "2h",
            },
        );
    }

    private async generateRefreshToken(userId: string) {
        const refreshTokenId = randomUUID();

        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 30);

        await prisma.refreshToken.create({
            data: {
                id: refreshTokenId,
                userId,
                expiresAt,
            },
        });

        return sign(
            {},
            this.getRefreshTokenSecret(),
            {
                subject: userId,
                jwtid: refreshTokenId,
                expiresIn: "30d",
            },
        );
    }

    async login(email: string, password: string) {
        if (!email?.trim()) {
            throw new Error("Email is required");
        }

        if (!password?.trim()) {
            throw new Error("Password is required");
        }

        const user = await prisma.user.findUnique({
            where: {
                email,
            },
        });

        if (!user) {
            throw new Error("Invalid credentials");
        }

        const passwordMatches = await compare(
            password,
            user.password,
        );

        if (!passwordMatches) {
            throw new Error("Invalid credentials");
        }

        const accessToken = this.generateAccessToken(user.id);

        const refreshToken =
            await this.generateRefreshToken(user.id);

        return {
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        };
    }

    async refresh(refreshToken: string) {
        if (!refreshToken?.trim()) {
            throw new Error("Refresh token is required");
        }

        let payload: RefreshTokenPayload;

        try {
            payload = verify(
                refreshToken,
                this.getRefreshTokenSecret(),
            ) as RefreshTokenPayload;
        } catch {
            throw new Error("Invalid refresh token");
        }

        const storedRefreshToken =
            await prisma.refreshToken.findUnique({
                where: {
                    id: payload.jti,
                },
            });

        if (!storedRefreshToken) {
            throw new Error("Refresh token not found");
        }

        if (storedRefreshToken.revokedAt) {
            throw new Error("Refresh token already used");
        }

        if (storedRefreshToken.expiresAt < new Date()) {
            throw new Error("Refresh token expired");
        }

        await prisma.refreshToken.update({
            where: {
                id: storedRefreshToken.id,
            },
            data: {
                revokedAt: new Date(),
            },
        });

        const accessToken =
            this.generateAccessToken(storedRefreshToken.userId);

        const newRefreshToken =
            await this.generateRefreshToken(
                storedRefreshToken.userId,
            );

        return {
            accessToken,
            refreshToken: newRefreshToken,
        };
    }

    async logout(refreshToken: string) {
        if (!refreshToken?.trim()) {
            throw new Error("Refresh token is required");
        }

        let payload: RefreshTokenPayload;

        try {
            payload = verify(
                refreshToken,
                this.getRefreshTokenSecret(),
            ) as RefreshTokenPayload;
        } catch {
            throw new Error("Invalid refresh token");
        }

        const storedRefreshToken =
            await prisma.refreshToken.findUnique({
                where: {
                    id: payload.jti,
                },
            });

        if (!storedRefreshToken) {
            throw new Error("Refresh token not found");
        }

        if (!storedRefreshToken.revokedAt) {
            await prisma.refreshToken.update({
                where: {
                    id: storedRefreshToken.id,
                },
                data: {
                    revokedAt: new Date(),
                },
            });
        }

        return {
            message: "Logged out successfully",
        };
    }
}