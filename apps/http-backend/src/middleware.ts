import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

export function middleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        res.status(401).json({
            message: "Unauthorized"
        });
        return;
    }

    const token = authHeader.slice(7);

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string"
        ) {
            res.status(401).json({
                message: "Invalid token"
            });
            return;
        }

        req.userId = decoded.userId;
        next();

    } catch {
        res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}