# Troubleshooting

## Brief Intake Looks Wrong

Run the local demo:

```bash
npm run demo
```

Then inspect the fixture brief text and expected category. In production, review
retrieval, prompt inputs, and adapter selection before changing model settings.

## Usage Limits Look Wrong

Regenerate the local report:

```bash
npm run report
```

For production systems, compare write-time usage events with the read model used
by plan boundary checks.

## Approval State Is Missing

Approval writes should be part of the same workflow that creates or updates a
brief output. If the approval store is separate, alert on failed writes.
