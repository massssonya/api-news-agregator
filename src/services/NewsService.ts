import { promises as fs } from 'fs'
import { NewsItem } from "../types/news.types";
import { pathToFile } from "../utils/path";

export class NewsService {
    private filePath: string;

    constructor(filePath: string) {
        this.filePath = pathToFile(filePath)
    }

    async readNews(): Promise<NewsItem[]> {
        try {
            const data = await fs.readFile(this.filePath, "utf-8");
            return JSON.parse(data);
        } catch (err: any) {
            if (err.code === "ENOENT") return [];
            throw err;
        }
    }

    // async getFeeds() {
    //     const data = await this.readNews()
    //     try {
    //         const feeds = data.flatMap(source => source.)
    //     } catch(err){

    //     }
    // }
}

export const newsService = new NewsService('public/sources.json');