import Parser from "rss-parser";
import { feedService } from "../FeedService";
import { NewsItem, NewsQuery } from "@/types/news.types";
import { FeedDto } from "@/types/dto/feed.dto";

const parser = new Parser();

export class NewsService {
	private feedService = feedService;

	async fetchNews(query: NewsQuery): Promise<NewsItem[]> {
		const { feeds = [], tags = [], search, limit = 20, offset = 0 } = query;

		let selectedFeeds: FeedDto[] = [];
		if (feeds.length > 0) {
			const allFeeds = await Promise.all(
				feeds.map(async (feedId) => await this.feedService.getById(feedId))
			);
			selectedFeeds = allFeeds.filter(Boolean) as FeedDto[];
			if (selectedFeeds.length === 0) throw new Error("No valid feeds found");
		} else if (tags.length > 0) {
			selectedFeeds = await this.feedService.getByTags(tags);
		} else {
			selectedFeeds = await this.feedService.getAll();
		}

		const allNews: NewsItem[] = [];

		for (const feed of selectedFeeds) {
			try {
				const parsed = await parser.parseURL(feed.url);

				console.log(parsed.items[0]);

				const items = parsed.items.map((item) => ({
					sourceId: feed.sourceId,
					tags: feed.tags,
					title: item.title ?? "",
					link: item.link ?? "",
					description: item.content ?? "",
					date: item.isoDate ?? item.pubDate ?? "",
					feedId: feed.id,
					image: item.enclosure ?? undefined,
				}));

				allNews.push(...items);
			} catch (err) {
				console.error(`Failed to parse feed ${feed.id}:`, err);
			}
		}

		let filtered = allNews;
		if (search) {
			const q = search.toLowerCase();
			filtered = filtered.filter(
				(n) =>
					n.title.toLowerCase().includes(q) ||
					n.description.toLowerCase().includes(q)
			);
		}

		filtered = filtered.sort(
			(a, b) =>
				new Date(b.pubDate || 0).getTime() - new Date(a.pubDate || 0).getTime()
		);

		return filtered.slice(offset, offset + limit);
	}
}

export const newsService = new NewsService();
