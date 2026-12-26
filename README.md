# IssueHub

A Linear-inspired, open-source team issue dashboard for managing GitHub issues across multiple organization repositories.

> **Project status: Early development.** Phase 1 is a frontend prototype using local demo data. GitHub organization authentication and live issue synchronization are planned for a future phase.

## Features

- Unified dashboard across multiple repositories
- Issue search and filters
- Create, view, close, and reopen local demo issues
- Labels, assignees, and repository selection
- Responsive layout
- LocalStorage persistence

## Tech stack

- [Nuxt 4](https://nuxt.com/)
- [Vue 3](https://vuejs.org/)
- TypeScript
- CSS

## Getting started

### Requirements

- Node.js 20.19+ or 22.12+
- npm

### Install and run

```bash
git clone https://github.com/YOUR-ORG/issuehub.git
cd issuehub
npm install
npm run dev
```

Open the local URL printed by Nuxt, usually `http://localhost:3000`.

Replace `YOUR-ORG` with the owner of the repository.

### Production build

```bash
npm run build
npm run preview
```

## Current limitations

- Phase 1 does not connect to GitHub.
- Issues are sample/local browser data, not real GitHub issues.
- The repository list is currently sample organization data.
- There is no authentication or multi-user backend yet.

**Never put GitHub tokens or OAuth secrets in client-side code.** Future GitHub integration must use a server-side GitHub App flow.

## Roadmap

- [x] Phase 1 dashboard and local demo issue workflow
- [ ] GitHub App installation for organizations
- [ ] Select and sync organization repositories
- [ ] Fetch real GitHub issues
- [ ] Create and update GitHub issues
- [ ] Webhook-based synchronization
- [ ] Team members, permissions, and assignment
- [ ] Tests and production hardening

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md), follow the [Code of Conduct](CODE_OF_CONDUCT.md), and use the issue templates for bugs and feature requests.

## Security

Please read [SECURITY.md](SECURITY.md) before reporting a vulnerability. Do not post secrets or access tokens in public issues.

## License

IssueHub is licensed under the [MIT License](LICENSE).
