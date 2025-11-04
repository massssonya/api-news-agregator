type QueryParams = Record<string, any>;

export abstract class BaseQueryBuilder<TQuery = any> {
	protected params: QueryParams;

	constructor() {
		this.params = {};
	}

	setParam(key: string, value: any) {
		if (value !== undefined && value !== null) {
			this.params[key] = value;
		}
		return this;
	}

	removeParam(key: string) {
		delete this.params[key];
		return this;
	}

	clear(): this {
		this.params = {};
		return this;
	}

	setFeeds(feeds: string[]): this {
		this.params.feeds = Array.isArray(feeds) ? feeds : [feeds];
		return this;
	}

	abstract build(): TQuery;
}
