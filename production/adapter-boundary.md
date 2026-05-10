# Adapter Boundary

The model adapter registry is local and deterministic. It exists to show where
a provider choice belongs, not to recommend a hosted provider.

Before connecting a model provider, decide:

- Which brief fields may be sent to the provider.
- Which model class handles strategy, creative, and technical briefs.
- What fallback does when the primary provider is unavailable.
- Which prompts and outputs are retained.
- Which unit estimates trigger approval before delivery.
