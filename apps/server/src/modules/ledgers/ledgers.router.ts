import { Router } from 'express';
import { z } from 'zod';
import { HttpError } from '../../shared/error-handler.js';

export const ledgersRouter = Router();

const ledgerSchema = z.object({
  name: z.string().min(2),
  type: z.enum(['customer', 'supplier', 'item']),
  contact: z.string().optional(),
  gstNumber: z.string().optional(),
  openingBalance: z.number().default(0),
  creditLimit: z.number().optional(),
});

const ledgers: Array<{
  id: string;
  name: string;
  type: 'customer' | 'supplier' | 'item';
  contact?: string;
  gstNumber?: string;
  openingBalance: number;
  creditLimit?: number;
  outstanding: number;
  createdAt: string;
}> = [];

ledgersRouter.get('/', (_req, res) => {
  res.json({ success: true, message: 'Ledgers retrieved', data: ledgers });
});

ledgersRouter.post('/', (req, res, next) => {
  try {
    const payload = ledgerSchema.parse(req.body);
    const entry = {
      id: crypto.randomUUID(),
      ...payload,
      outstanding: payload.openingBalance,
      createdAt: new Date().toISOString(),
    };
    ledgers.push(entry);
    res.status(201).json({ success: true, message: 'Ledger created', data: entry });
  } catch (error) {
    next(new HttpError('Invalid ledger payload', 400));
  }
});

ledgersRouter.get('/:id', (req, res) => {
  const item = ledgers.find((entry) => entry.id === req.params.id);
  if (!item) {
    throw new HttpError('Ledger not found', 404);
  }
  res.json({ success: true, message: 'Ledger retrieved', data: item });
});
