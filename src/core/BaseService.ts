import { randomUUID } from "crypto";

export abstract class BaseService<TInternal extends {id: string}, TPublic = TInternal> {
    protected cache: Map<string, TInternal> | null;

    constructor(useCache = true){
        this.cache = useCache ? new Map() : null;
    }

    abstract getAll(): Promise<TPublic[]>
    abstract getById(id: string): Promise<TPublic | null>
    abstract create(data: Partial<TInternal>): Promise<TPublic>;
    abstract update(id:string, data: Partial<TInternal>): Promise<TPublic | null>;
    abstract delete(id: string): Promise<boolean>

    protected setCache(data: TInternal[]): void{
        if(!this.cache) return;
        this.cache.clear();
        for(const item of data){
            this.cache.set(item.id, item)
        }
    }

    protected getFromCache(id: string): TInternal | null {
        if(!this.cache) return null;
        return this.cache.get(id) ?? null
    }

    protected generateId(): string {
        return randomUUID();
    }
}