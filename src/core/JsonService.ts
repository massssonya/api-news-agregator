import path from "path";
import { promises as fs } from "fs"

import { BaseService } from "./BaseService";

export class JsonService<TInternal extends { id: string }, TPublic = TInternal> extends BaseService<TInternal, TPublic> {
    constructor(private fileName: string, useCache = true) {
        super(useCache)
    }

    private get filePath(): string {
        return path.resolve('public', this.fileName)
    }

    protected async read(): Promise<TInternal[]> {
        const data = await fs.readFile(this.filePath, "utf-8")
        return JSON.parse(data) as TInternal[]
    }

    protected async write(data: TInternal[]): Promise<void> {
        await fs.writeFile(this.filePath, JSON.stringify(data, null, 2), "utf-8")
    }

    async getAll(): Promise<TPublic[]> {
        const data = await this.read()
        this.setCache(data)
        return data as unknown as TPublic[];
    }

    async getById(id: string): Promise<TPublic | null> {
        const cached = this.getFromCache(id)
        if (cached) return cached as unknown as TPublic;
        const data = await this.read()
        const found = data.find((item) => item.id === id);
        return found ? (found as unknown as TPublic) : null;
    }

    async create(item: Partial<TInternal>): Promise<TPublic> {
        const data = await this.read()
        const newItem: TInternal = {
            id: this.generateId(),
            ...item
        } as TInternal
        data.push(newItem)
        await this.write(data)
        this.setCache(data)
        return newItem as unknown as TPublic;
    }

    async update(id: string, newData: Partial<TInternal>): Promise<TPublic | null> {
        if (!newData) return null

        const data = await this.read()
        const index = data.findIndex(i => i.id === id)
        if (index === -1) return null

        data[index] = { ...data[index], ...newData }
        await this.write(data)
        this.setCache(data)

        return data[index] as unknown as TPublic;
    }

    async delete(id: string): Promise<boolean> {
        const data = await this.read()
        const filtered = data.filter(i => i.id !== id)
        if (filtered.length === data.length) return false

        await this.write(filtered)
        this.setCache(filtered)
        return true
    }
}