# Billing Boundary

The fixture models monthly unit limits, seat limits, and approval thresholds.
These are examples for testing boundary behavior.

Production systems need separate decisions for:

- Plan source of truth
- Payment provider
- Invoice timing
- Usage event write path
- Limit enforcement timing
- Manual override policy

Keep read-only plan checks separate from writes that consume usage. This keeps
project previews and support investigations from changing counters.
