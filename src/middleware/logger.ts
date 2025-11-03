import {Request, Response, NextFunction} from "express"

export const loggerMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const timestamp = new Date(Date.now()).toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
    next()
}