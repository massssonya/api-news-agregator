import { NewsQuery } from "@/types/news.types";
import { BaseQueryBuilder } from "@/utils/builders/base-query-builder";

export class NewsQueryBuilder extends BaseQueryBuilder<NewsQuery> {
	setFeeds(feeds: string[]): this {
		return this.setParam("feeds", feeds);
	}

	setTags(tags: string[]): this {
		return this.setParam("tags", tags);
	}

	setSearch(query: string): this {
		return this.setParam("search", query);
	}

	setPagination(limit: number, offset: number = 0): this {
		this.setParam("limit", limit);
		this.setParam("offset", offset);
		return this;
	}

	build(): NewsQuery {
		return { ...this.params };
	}
}
