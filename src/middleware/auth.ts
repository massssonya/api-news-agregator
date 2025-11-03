import jwt from "jsonwebtoken"
import { NextFunction, Request, Response } from "express";

const SECRET = process.env.JWT_SECRET

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer')) {
        return res.status(401).json({ message: 'No token provided' })
    }

    const token = authHeader.split(" ")[1]

    try {
        const decoded = jwt.verify(token, SECRET) as { id: string; role: string }
        // @ts-ignore
        req.user = decoded
        next()
    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired token" });
    }
}