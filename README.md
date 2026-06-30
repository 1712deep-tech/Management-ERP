# SmartERP

SmartERP is a modular enterprise ERP platform inspired by TallyPrime. Phase 1 focuses on a robust foundation for ledgers, vouchers, and reporting.

## Architecture

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Express.js, TypeScript, Zod
- Database: PostgreSQL (planned for next phase)
- Security: Helmet, CORS, rate limiting, structured error handling

## Running locally

1. Install dependencies: npm install
2. Start backend: npm run dev --workspace apps/server
3. Start frontend: npm run dev --workspace apps/web

## Phase 1 scope

- Ledger module with customer, supplier, and item entries
- Voucher module for sales and purchase flows
- Reporting route scaffolding
- Keyboard-first, enterprise-style UI shell
