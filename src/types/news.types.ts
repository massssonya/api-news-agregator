export type Tag =
    | "general"
    | 'articles'
    | 'paper'
    | 'people'
    | 'investigations'
    | 'business'
    | 'economics'
    | 'finance'
    | 'politics'
    | 'technology'
    | 'realty'
    | 'auto'
    | 'management'
    | 'lifestyle'
    | ''

export interface RssFeed {
    id: string;
    name: string;
    url: string;
    tags: Tag[];
}

export interface RssSource {
    id: string;
    name: string;
    feeds: RssFeed[];
}

export interface RssConfig {
    rssSources: RssSource[];
}

export interface NewsItem {
    sourceId: string;
    // sourceName: string;
    feedId: string;
    title: string | undefined;
    link: string | undefined;
    date: string | undefined;
    description?: string;
    tags: string[];
    image?: {
        url: string | undefined;
        [key: string]: any;
    } | undefined;
    [key: string]: any;
}

export interface NewsQuery {
	feeds?: string[];
	tags?: string[];
	search?: string;
	limit?: number;
	offset?: number;
}
