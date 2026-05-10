# Observability

Minimum production signals:

- Request count, latency, and error rate by route
- Brief intake count and adapter selection count
- Model timeout and fallback count
- Approval state changes
- Usage limit warnings
- Audit write failures

Logs should include request ID, client ID, actor ID when available, route,
outcome, and duration. Avoid logging full brief bodies unless there is an
explicit retention policy.
