import express, { Request, Response } from 'express'
import { newsService } from '@/services/NewsService';

const router = express.Router()

router.get('/', async (req: Request, res: Response) => {
    try {
        // const sources = typeof req.query.sources === 'string'
        //     ? req.query.sources.split(',')
        //     : [];

        // const tags: string[] = [];
        // if (req.query.tag) {
        //     const tagParam = Array.isArray(req.query.tag) ? req.query.tag : [req.query.tag];
        //     for (const tag of tagParam) {
        //         if (typeof tag === 'string') {
        //             tags.push(tag);
        //         }
        //     }
        // }

        // const match =
        //     req.query.match === "and" || req.query.match === "or"
        //         ? req.query.match
        //         : "or";

        // const news = await collectNews({ sources, tags, match });
        const news = await newsService.readNews();
        
        res.json(news)

    } catch (err) {
        console.error('Error collecting news', err);
        res.status(500).json({ error: 'Failed to fetch news' })
    }

})

export default router