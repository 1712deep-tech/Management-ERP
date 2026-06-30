import { Router } from 'express';
import { z } from 'zod';
import { HttpError } from '../../shared/error-handler.js';

export const vouchersRouter = Router();

const voucherSchema = z.object({
  type: z.enum(['sales', 'purchase']),
  number: z.string().min(1),
  ledgerId: z.string().min(1),
  amount: z.number().positive(),
  status: z.enum(['draft', 'posted', 'paid']).default('draft'),
  items: z.array(z.object({ name: z.string(), quantity: z.number(), rate: z.number() })).default([]),
});

const vouchers: Array<{
  id: string;
  type: 'sales' | 'purchase';
  number: string;
  ledgerId: string;
  amount: number;
  status: 'draft' | 'posted' | 'paid';
  items: Array<{ name: string; quantity: number; rate: number }>;
  createdAt: string;
}> = [];

vouchersRouter.get('/', (_req, res) => {
  res.json({ success: true, message: 'Vouchers retrieved', data: vouchers });
});

vouchersRouter.post('/', (req, res, next) => {
  try {
    const payload = voucherSchema.parse(req.body);
    const entry = {
      id: crypto.randomUUID(),
      ...payload,
      createdAt: new Date().toISOString(),
    };
    vouchers.push(entry);
    res.status(201).json({ success: true, message: 'Voucher created', data: entry });
  } catch (error) {
    next(new HttpError('Invalid voucher payload', 400));
  }
});
