import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { logger } from './shared/logger.js';
import { errorHandler } from './shared/error-handler.js';
import { healthRouter } from './modules/health/health.router.js';
import { ledgersRouter } from './modules/ledgers/ledgers.router.js';
import { vouchersRouter } from './modules/vouchers/vouchers.router.js';

dotenv.config();

const app = express();
const server = createServer(app);
const port = Number(process.env.PORT ?? 4000);

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN ?? '*' }));
app.use(compression());
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));
app.use(express.json({ limit: '2mb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

app.use('/api/health', healthRouter);
app.use('/api/v1/ledgers', ledgersRouter);
app.use('/api/v1/vouchers', vouchersRouter);

app.use(errorHandler);

server.listen(port, () => {
  logger.info(`SmartERP server listening on port ${port}`);
});
