import bcrypt from "bcrypt"
import { UsersService } from "./UsersService"
import { createToken, verifyToken } from "@/utils/jwt";

export class AuthService {
    private revokedTokens = new Set<string>()

    constructor(private usersService = new UsersService()) { }

    async login(email: string, password: string) {
        const user = await this.usersService.findByEmail(email)
        if (!user) throw new Error("User not found");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new Error("Invalid password");

        const token = createToken({ id: user.id, role: user.role });
        const safeUser = this.usersService.toSafeUser(user);

        return { token, user: safeUser };

    }

    async logout(token:string):Promise<void>{
        try {
            verifyToken(token)
            this.revokedTokens.add(token)
        } catch(err){
            throw new Error("Invalid token")
        }
    }

    isTokenRevoked(token:string): boolean {
        return this.revokedTokens.has(token)
    }
}