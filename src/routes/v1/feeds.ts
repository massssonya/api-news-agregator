import { feedService } from "@/services";
import { FeedDto } from "@/types/dto/feed.dto";
import { extractTags } from "@/utils/helpers";
import express, { Request, Response } from "express";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
	try {
		const tags = extractTags(req.query);
		let feeds;

		if (tags && tags.length > 0) {
			if (tags.length === 1) {
				feeds = await feedService.getByTag(tags[0]);
			} else {
				feeds = await feedService.getByTags(tags);
			}
		} else {
			feeds = await feedService.getAll();
		}

		if (!feeds) {
			return res.status(404).json({
				status: "Error",
				message: "Failed to get feeds"
			});
		}
		res.status(200).json({
			status: "Success",
			data: feeds
		});
	} catch (err) {
		console.error("Error getting sources", err);
		res.status(500).json({ error: "Failed to get feeds" });
	}
});

router.get("/:id", async (req: Request, res: Response) => {
	const id = req.params.id;
	try {
		const feed = await feedService.getById(id);

		if (!feed) {
			return res.status(404).json({
				status: "Error",
				message: `Failed to get feed with id ${id}`
			});
		}
		res.status(200).json({
			status: "Success",
			data: feed
		});
	} catch (err) {
		console.error(`Error getting feed with id ${id}`, err);
		res.status(500).json({ error: `Failed to get feed with id ${id}` });
	}
});

router.delete("/:id", async (req: Request, res: Response) => {
	const id = req.params.id;
	try {
		const feed = await feedService.delete(id);

		if (!feed) {
			return res.status(404).json({
				status: "Error",
				message: `Failed to delete feed with id ${id}`
			});
		}
		res.status(200).json({
			status: "Success",
			data: feed
		});
	} catch (err) {
		console.error(`Error delete feed with id ${id}`, err);
		res.status(500).json({ error: `Failed to delete feed with id ${id}` });
	}
});

router.post("/", async (req: Request, res: Response) => {
	const data = req.body as Partial<FeedDto>;
	try {
		const feed = await feedService.create(data);

		if (!feed) {
			return res.status(404).json({
				status: "Error",
				message: `Failed to create feed`
			});
		}
		res.status(200).json({
			status: "Success",
			data: feed
		});
	} catch (err) {
		console.error(`Error create feed`, err);
		res.status(500).json({ error: `Failed to create feed` });
	}
});

router.patch("/:id", async (req: Request, res: Response) => {
	const id = req.params.id;
	const data = req.body as Partial<FeedDto>;
	try {
		const feed = await feedService.update(id, data);

		if (!feed) {
			return res.status(404).json({
				status: "Error",
				message: `Failed to update feed with id ${id}`
			});
		}
		res.status(200).json({
			status: "Success",
			data: feed
		});
	} catch (err) {
		console.error(`Error update feed with id ${id}`, err);
		res.status(500).json({ error: `Failed to update feed with id ${id}` });
	}
});

export default router;
