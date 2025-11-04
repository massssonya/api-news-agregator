import { ParsedQs } from "qs";

export function extractTags(query: ParsedQs): string[] | null {
	const { tag, tags } = query;

	if (typeof tag === "string") {
		return [tag.trim()];
	}

	if (typeof tags === "string") {
		return tags
			.split(",")
			.map((t) => t.trim())
			.filter(Boolean);
	}

	if (Array.isArray(tags)) {
		return tags.map((t) => String(t).trim()).filter(Boolean);
	}

	return null;
}

export function extractFeeds(query: ParsedQs): string[] | null {
	const { feed, feeds } = query;

	if (typeof feed === "string") {
		return [feed.trim()];
	}

	if (typeof feeds === "string") {
		return feeds
			.split(",")
			.map((f) => f.trim())
			.filter(Boolean);
	}

	if (Array.isArray(feeds)) {
		return feeds.map((f) => String(f).trim()).filter(Boolean);
	}

	return null;
}
