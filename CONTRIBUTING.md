# Contributing

Keep changes local-first and reproducible.

Before opening a change:

```bash
npm test
npm run demo
npm run report
npm run boundary
npm pack --dry-run
```

Avoid adding network-dependent tests unless they are explicitly skipped by
default and have a documented local replacement.
