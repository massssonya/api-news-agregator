import { randomUUID } from 'crypto';
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { User } from '../types/user.types';
import { UserDto } from '../types/dto/user.dto';
import { config } from '../config/config';
import { JsonService } from '@/core/JsonService';



export class UsersService extends JsonService<UserDto, User> {

    constructor() {
        super("users.json", true)
    }

    toSafeUser(user: UserDto): User {
        const { password, ...safeUser } = user;
        return safeUser;
    }

    async getAll(): Promise<User[]> {
        const users = await this.read();
        const safeUsers = users.map((u) => this.toSafeUser(u));
        return safeUsers
    }

    async getById(userId: string): Promise<User | null> {
        const users = await this.read()
        const safeUser = this.toSafeUser(users.find((u) => u.id === userId)) || null
        return safeUser
    }

    async create(user: Partial<UserDto>): Promise<User> {
        if (!user.email) throw new Error("Email is required");
        if (!user.password) throw new Error("Password is required");

        const users = await this.read();

        if (users.some((u) => u.email === user.email)) {
            throw new Error("User already exists");
        }

        const passwordHash = await bcrypt.hash(user.password, 10)

        const newUser: UserDto = {
            id: randomUUID(),
            name: user.name ?? "unknown",
            email: user.email,
            role: user.role ?? "user",
            password: passwordHash
        };

        users.push(newUser);

        await this.write(users);

        const safeUser = this.toSafeUser(newUser)

        return safeUser;
    }

    async update(id: string, newData: Partial<UserDto>): Promise<User | null> {
        if (!newData) return null

        const users = await this.read();
        const index = users.findIndex(i => i.id === id)
        if (index === -1) return null

        users[index] = { ...users[index], ...newData }
        await this.write(users)
        this.setCache(users)

        return this.toSafeUser(users[index]) as unknown as User;
    }

    async findByEmail(email: string): Promise<UserDto | null> {
        const users = await this.read()
        return users.find(u => u.email === email) ?? null
    }
}

export const usersService = new UsersService();