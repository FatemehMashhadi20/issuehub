# Contributing to IssueHub

Thanks for your interest in contributing! Contributions of bug fixes, documentation, tests, and thoughtful feature improvements are welcome.

## Before you start

1. Read the [README](README.md) and check the existing issues.
2. For a substantial change, open an issue first to discuss the approach.
3. Be respectful and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Development setup

Requirements:
- Node.js 20.19+ or 22.12+
- npm

```bash
git clone https://github.com/YOUR-ORG/issuehub.git
cd issuehub
npm install
npm run dev
```

Replace `YOUR-ORG` with the GitHub account or organization that owns your fork.

## Making a change

1. Create a focused branch, for example `fix/issue-filter` or `feat/label-filter`.
2. Keep changes small and focused.
3. Follow the existing Vue, Nuxt, and TypeScript patterns.
4. Avoid committing credentials, access tokens, `.env` files, or personal data.
5. Run the available checks before opening a pull request.

```bash
npm run build
```

## Pull requests

- Explain the problem and your solution.
- Link related issues using `Fixes #123` when applicable.
- Include screenshots for visual changes.
- Describe how you tested the change.
- Update documentation when behavior or setup changes.

## Reporting bugs and suggesting features

Use the GitHub issue templates. Include clear reproduction steps, expected behavior, and actual behavior for bug reports.

## Security issues

Please do not report security vulnerabilities in public issues. Follow [SECURITY.md](SECURITY.md).
