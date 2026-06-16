import { compare } from "bcrypt";
import { sign } from "jsonwebtoken";
import { prisma } from "../../database/prisma";

export class AuthService {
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

        const token = sign(
            {
                id: user.id,
            },
            process.env.JWT_SECRET as string,
            {
                subject: user.id,
                expiresIn: "7d",
            },
        );

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        };
    }
}