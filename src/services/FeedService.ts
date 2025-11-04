import { JsonService } from "@/core/JsonService";
import { FeedDto } from "@/types/dto/feed.dto";

export class FeedService extends JsonService<FeedDto>{
	constructor(){
		super("feeds.json", true)
	}

	async getByTag(tag: string): Promise<FeedDto[]> {
		const feeds = await this.read()
		return feeds.filter(feed => feed.tags.includes(tag))
	}

	async getByTags(tags: string[]): Promise<FeedDto[]> {
		const feeds = await this.read()
		return feeds.filter(feed => tags.some(tag => feed.tags.includes(tag)))
	}
}

export const feedService = new FeedService()
