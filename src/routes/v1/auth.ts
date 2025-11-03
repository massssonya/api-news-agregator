import { AuthService } from '@/services';
import express, { Request, Response } from 'express'


const router = express.Router()

const authService = new AuthService()

router.post("/login", async (req: Request, res: Response) => {
    try {
        const { password, email } = req.body;
        const result = await authService.login(email, password);
        res.json(result);
    } catch (error) {
        res.status(401).json({ message: 'Invalid credentials' });
    }
})

router.post("/logout", async (req: Request, res: Response) => {
    try {
        const { token } = req.body;
        const result = await authService.logout(token);
        res.json(result);
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
})

router.post("/isTokenRevoked", async (req: Request, res: Response) => {
    try {
        const { token } = req.body;
        const result = await authService.isTokenRevoked(token);
        res.json(result);
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
})

export default router