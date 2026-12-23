# Mo Tech Tools — the hub for all 20 tools

One page that gathers every free Arabic Mo Tech tool: instant search, group filters, and a direct link to each tool and its code.

**[Open the hub](https://motechacademyeg.github.io/motech-tools/)** — or download the repo and open `index.html`.

---

## Why this page

The tools were spread across 20 repositories, and each one was only reachable if someone sent you its link.
This page puts them in one place: type "invoice" or "PDF" and find it.

## What it does

- **20 tools**, one line of description each.
- **Instant search** in Arabic and English (name, description, tags).
- **Group filter**: content, business, images & PDF, video, web.
- **Live page link + code link** for every tool.
- **Arabic RTL, mobile first**, no external library, no network request.

## Usage

Type a word in the search box, or pick a group, then press "Open the tool".

## Tests

```bash
node --test
```

5 tests: tool count and unique slugs, name/description/known group for each tool, live and repo URL building,
Arabic and English search, and group filtering.

## Project layout

```
index.html    The page
tools.js      The 20 tools' data + search and filtering
hub.test.js   Tests
```

## Honest notes

- **The data is hand-written in `tools.js`**: a new tool has to be added there too.
- **No analytics**: no tracking, no visit counter, so you will not know who opened what.
- **The tools themselves live on GitHub Pages**; the hub links to them directly.

## License

MIT.

---

Part of the Mo Tech tools program — free, open-source tools for Arabic content.

**العربية:** [README.md](README.md)
