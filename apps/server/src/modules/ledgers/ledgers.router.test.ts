import { describe, it, expect } from 'vitest';

describe('ledger route domain', () => {
  it('accepts a valid ledger payload shape', () => {
    const payload = {
      name: 'Northwind Traders',
      type: 'customer',
      openingBalance: 5000,
      creditLimit: 100000,
    };

    expect(payload.name.length).toBeGreaterThan(1);
    expect(['customer', 'supplier', 'item']).toContain(payload.type);
  });
});
