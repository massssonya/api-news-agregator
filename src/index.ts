import 'module-alias/register';
import { configDotenv } from 'dotenv';
configDotenv();

import express from 'express';
import cors from 'cors';
import { authMiddleware, loggerMiddleware } from '@/middleware';
import { authRouter, feedsRouter, newsRouter, sourcesRouter, usersRouter } from '@/routes/v1';

const app = express();
const PORT = process.env.PORT

app.use(cors());
app.use(express.json())

app.use(loggerMiddleware)

app.use('/api/v1/sources', sourcesRouter)
app.use('/api/v1/feeds', feedsRouter)
app.use('/api/v1/news', newsRouter)
app.use('/api/v1/users', usersRouter)
app.use('/api/v1/auth', authRouter)

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
