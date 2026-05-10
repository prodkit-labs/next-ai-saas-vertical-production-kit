# next-ai-saas-vertical-production-kit

Local-first agency client portal preset. It models client workspaces, projects,
AI-assisted brief intake, model adapter selection, usage metering, approval
states, and audit events without requiring hosted services.

The kit is meant for developers who want a narrow SaaS application shape before
choosing a framework deployment path, billing provider, or AI provider.

## Quickstart

```bash
npm test
npm run demo
npm run report
npm run boundary
npm pack --dry-run
```

## Local Boundaries

- No production secrets are required.
- Brief intake is deterministic and does not call remote model APIs.
- Billing and provider choices are represented as decision boundaries.
- Fixture records are synthetic and safe to run locally.
- Plan limits are examples, not hosted service recommendations.

## Included Surfaces

- Client workspace and project fixtures
- Deterministic AI brief intake
- Model adapter registry with fallback fixture
- Usage metering by client
- Approval queue state
- Audit event feed
- Production docs map
- CI, tests, local demo, package pack validation, and public-boundary scan

## Production Docs

Start with [production/README.md](production/README.md).

## License

MIT
