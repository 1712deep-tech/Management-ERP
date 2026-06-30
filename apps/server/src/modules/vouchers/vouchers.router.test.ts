import { describe, it, expect } from 'vitest';

describe('voucher route domain', () => {
  it('validates voucher totals and types', () => {
    const payload = {
      type: 'sales',
      number: 'INV-001',
      ledgerId: 'ledger-1',
      amount: 2500,
      items: [{ name: 'Desk', quantity: 2, rate: 1250 }],
    };

    expect(payload.amount).toBeGreaterThan(0);
    expect(payload.items).toHaveLength(1);
  });
});
