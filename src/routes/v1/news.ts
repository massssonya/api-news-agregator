import { newsService } from "@/services";
import { NewsQueryBuilder } from "@/services/news";
import express, { Request, Response } from "express";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
	try {
		const builder = new NewsQueryBuilder();
		const feedsParam = req.query.feeds;
		let feeds: string[] = [];
		if (typeof feedsParam === "string") {
			if (feedsParam.includes(","))
				feeds = feedsParam.split(",").map((f) => f.trim());
			else feeds = [feedsParam.trim()];
		}
		builder.setFeeds(feeds);

		if (req.query.tags) builder.setTags((req.query.tags as string).split(","));
		if (req.query.search) builder.setSearch(req.query.search as string);

		if (req.query.limit) builder.setPagination(Number(req.query.limit));
		if (req.query.offset) builder.setPagination(Number(req.query.limit), Number(req.query.offset));

		const query = builder.build();
		const news = await newsService.fetchNews(query);

		if (!news) {
			return res.status(404).json({
				status: "Error",
				message: "Failed to get news"
			});
		}
		res.status(200).json({
			status: "Success",
			data: news
		});
	} catch (err) {
		console.error("Error getting news", err);
		res.status(500).json({ error: "Failed to get news" });
	}
});

export default router;
