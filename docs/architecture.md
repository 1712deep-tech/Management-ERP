# SmartERP architecture

## Module map

- Domain modules: ledgers, vouchers, health
- Shared infrastructure: logger, error handling
- Web app: dashboard, ledgers, vouchers, reports

## Design principles

- Feature-based folder structure
- Shared domain contracts and reusable services
- Strong request validation with Zod
- Structured errors and logging
- Ready for future database-backed persistence and RBAC
