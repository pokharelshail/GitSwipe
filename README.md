<div align="center">

# 💘 GitSwipe

### Tired of swiping for matches? Swipe your GitHub instead.

**Runs locally. No account. No server. Just you and your 47 dead repos.**

![GitSwipe Demo](assets/demo.gif)

[![GitHub stars](https://img.shields.io/github/stars/pokharelshail/gitswipe?style=flat-square&color=pink)](https://github.com/pokharelshail/gitswipe/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Made with ❤️](https://img.shields.io/badge/made%20with-%E2%9D%A4%EF%B8%8F-red?style=flat-square)](https://github.com/pokharelshail/gitswipe)

</div>

---

## What is it?

A Tinder-style interface for managing your GitHub repos. Runs on your machine, calls GitHub's API directly from your browser. Nothing is stored anywhere except in memory while the tab is open.

| Swipe / Key | Action |
|-------------|--------|
| → or `D` | Keep it 💚 |
| ← or `A` | Make it private 🔒 |
| ↑ or `W` | Delete it (asks first) 🗑️ |
| `Ctrl+Z` | Undo last action ↩ |

---

## Run it

```bash
git clone https://github.com/pokharelshail/gitswipe.git
cd gitswipe
npm install
npm start
```

Browser opens automatically at `http://localhost:3420`.

---

## Setup

1. Run `npm start`
2. Go to [github.com/settings/tokens/new](https://github.com/settings/tokens/new?scopes=repo,delete_repo&description=GitSwipe) — create a token with `repo` + `delete_repo` scopes
3. Paste it in. Start swiping.

That's it.

---

## Features

- **Zero tracking** — token stays in memory only, never leaves your machine
- **All API calls go browser → GitHub directly** — no middleman
- **Filter** — All / Public / Private / Forks / Archived / No Description
- **Undo** — revert any privatization instantly
- **Handles 500+ repos** — paginates automatically
- **Touch support** — works on mobile too if you expose the local server
- **Shareable end screen** — tweet your cleanup stats when done

---

## Security

Your token is stored **only in memory**. Close the tab and it's gone. No `.env`, no config file, no cookies. The app is ~500 lines of vanilla HTML/CSS/JS — read it yourself in `public/index.html`.

---

## Contributing

```bash
git clone https://github.com/pokharelshail/gitswipe.git
cd gitswipe
npm install
npm start
# edit public/index.html — that's the whole app
```

---

## License

MIT
