import jwt from "jsonwebtoken"
import { config } from "@/config/config"

const SECRET = process.env.JWT_SECRET
const EXPIRES_IN = config.jwt.expiresIn

if (!SECRET) {
    throw new Error("JWT_SECRET не установлен в переменных окружения. Пожалуйста, проверьте ваш .env файл.");
}

export function createToken(payload: object): string {
    const token = jwt.sign(payload, SECRET, {
        expiresIn: EXPIRES_IN
    })
    if(!token) throw new Error("Error creating token")
    return token
}

export function verifyToken<T>(token: string): T {
    return jwt.verify(token, SECRET) as T

}