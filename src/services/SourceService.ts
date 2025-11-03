import { SourceDto } from "@/types/dto/source.dto";
import { JsonService } from "@/core/JsonService";

export class SourceService extends JsonService<SourceDto> {

    constructor() {
        super("sources.json", true)
    }

    async create(item: Partial<SourceDto>): Promise<SourceDto> {
        if (!item.name) throw new Error("Source name is required")

        const newId = !item.id ? this.generateId() : item.id
        const data = await this.read()

        if (data.some(s => s.id === newId)) {
            throw new Error("Source ID already exists")
        }
        if (data.some(s => s.name === item.name)) {
            throw new Error("Source name already exists");
        }
        const newItem = {
            id: this.generateId(),
            ...item
        } as SourceDto

        await this.write([...data, newItem])
        this.setCache(data)

        return newItem;
    }

    // async updateSource(sourceId: string, data: UpdateSource): Promise<SourceDto | null> {
    //     if (!data) throw new Error("No data to update");
    
    //     const sources = await this.readSources();
    
    //     const exists = sources.some(s => s.id === sourceId);
    //     if (!exists) throw new Error("Source does not exist");
    
    //     const newSources = sources.map(s =>
    //         s.id === sourceId ? { ...s, ...data } : s
    //     );
    
    //     await this.writeSources(newSources);
    
    //     return newSources.find(s => s.id === sourceId) ?? null;
    // }
}

export const sourceService = new SourceService()