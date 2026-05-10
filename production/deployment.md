# Deployment

Local defaults are meant for development only.

Production deployment decisions:

- Framework hosting path for the web app and API routes
- Transactional store for clients, projects, briefs, and usage
- Queue for intake, model calls, notifications, and exports
- Identity and role mapping for client members and agency operators
- Secret injection through the deployment platform, never files
- Backup and restore checks before live usage
