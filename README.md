# 4000 Marks

[![Build and deploy](https://github.com/juan4dev/4000marks/actions/workflows/pages.yml/badge.svg?branch=main&event=push)](https://github.com/juan4dev/4000marks/actions/workflows/pages.yml?query=branch%3Amain+event%3Apush)

A personal board for reflecting on the time you've lived. Enter your date of birth and watch one square fill for each completed week. No countdowns, streaks, or accounts. Your board stays in your browser.

**[Open the board](https://juan4dev.github.io/4000marks/)**
Install it from your browser menu to open it as an app. On iPhone or iPad, use Safari's Share → Add to Home Screen. After the first successful online load, the board can also open offline.

An independent project by [Juan López](https://juan4.dev), inspired by *Four Thousand Weeks* by Oliver Burkeman and a wooden week-by-week board.

## Run locally

Requires Node.js 24 and Python 3 for the local server. If you use nvm, run `nvm use` to select the Node version from `.nvmrc`.

```sh
npm ci
npm test
python3 -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000). Use `npm run build` to build without running the tests.

## Maintenance

GitHub Actions tests pull requests and publishes `main` to GitHub Pages. Protect the default branch by requiring pull requests and the `verify` check, with squash merges and no required reviewer for a solo repository.

Dependabot opens pull requests for npm and GitHub Actions updates. Review the change, then squash-merge when `verify` passes. The [Pages workflow](.github/workflows/pages.yml) deploys the result automatically; dependency updates are not merged automatically.

## License

[MIT](LICENSE)
