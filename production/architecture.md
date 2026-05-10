# Architecture

The preset separates the client portal into seven surfaces:

- Client workspace records
- Project records
- Brief intake records
- Model adapter selection
- Usage metering
- Approval queue state
- Audit events

The local implementation stores these as JSON fixtures and pure JavaScript
modules. A production system should replace fixtures with durable storage,
identity, queueing, model gateway, billing provider, and audit log services.
