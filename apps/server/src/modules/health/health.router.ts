import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({ success: true, message: 'SmartERP API is healthy', data: { service: 'server', version: '0.1.0' } });
});
