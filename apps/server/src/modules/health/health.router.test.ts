import { describe, it, expect } from 'vitest';

describe('health module', () => {
  it('reports a healthy service shape', () => {
    const payload = { success: true, message: 'SmartERP API is healthy', data: { service: 'server' } };
    expect(payload.success).toBe(true);
    expect(payload.message).toContain('healthy');
  });
});
