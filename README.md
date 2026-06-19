# Mark Doan Converter

A live, GitHub-flavored Markdown editor and previewer. Write on the left, see it rendered on the right — instantly, with syntax highlighting, dark/light mode, and one-click export.

## What It Does

Mark Doan Converter is a fully client-side React app that takes raw Markdown text and renders it as styled HTML in real time. It uses the full GitHub-Flavored Markdown (GFM) spec: task lists, tables, fenced code blocks with per-language syntax highlighting, blockquotes, strikethrough, and autolinks.

No backend, no server, no build step required to use — just open and write.

## Features

| Feature | Details |
|---------|---------|
| **Split / Preview / HTML views** | Edit alongside your output, go full-screen preview, or inspect the raw rendered HTML |
| **Syntax highlighting** | highlight.js — theme switches automatically with dark/light mode |
| **Dark & Light mode** | One-click toggle; editor, preview, and code blocks all follow the theme |
| **Scroll sync** | Preview auto-scrolls to match your editor position |
| **Draggable divider** | Resize the editor/preview split by dragging |
| **Export .md** | Download the raw Markdown source |
| **Export .html** | Download a self-contained HTML file with embedded styles and hljs theme |
| **Copy HTML** | Copies rendered HTML to clipboard instantly |
| **Live stats** | Word count, character count, line count, estimated read time |

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | React 18 |
| Bundler | Vite 5 |
| Styling | Tailwind CSS v3 |
| Package manager | Yarn |
| Markdown parsing | marked v12 (GFM) |
| Sanitization | DOMPurify v3 |
| Syntax highlighting | highlight.js v11 |

## Project Structure

```
mark-doan-converter/
├── index.html                  # App shell + Google Fonts (Albert Sans, Source Serif 4, JetBrains Mono)
├── package.json
├── vite.config.js
├── tailwind.config.js          # Custom warm palette + dark mode class strategy
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Global state, layout, dark-mode class toggle on <html>
    ├── index.css               # Tailwind directives + .md-prose custom styles for the preview
    ├── sample.js               # Default sample Markdown content shown on load
    ├── components/
    │   ├── Header.jsx          # Top bar: logo/brand, view switcher, sync toggle, action buttons
    │   ├── Editor.jsx          # Textarea editor pane (forwardRef to textarea element)
    │   ├── Preview.jsx         # Rendered HTML pane — runs hljs + link targeting after each render
    │   ├── HtmlSource.jsx      # Raw HTML source view (dark code panel)
    │   ├── Divider.jsx         # Draggable col-resize splitter between editor and preview
    │   └── Footer.jsx          # Stats bar: words, chars, lines, read time
    ├── hooks/
    │   ├── useMarkdown.js      # marked.parse() + DOMPurify.sanitize() — returns safe HTML string
    │   └── useStats.js         # Computes word/char/line/read-time stats from raw Markdown
    └── utils/
        └── download.js         # Blob download helper + buildStandaloneHtml for .html export
```

## Getting Started

```bash
# Install dependencies
yarn

# Start the dev server
yarn dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
# Production build
yarn build

# Preview the production build locally
yarn preview
```

## How It Works

1. **State lives in `App.jsx`** — markdown text (`md`), active view, theme, split ratio, scroll-sync toggle, and copy feedback state all live here. Dark mode is applied by toggling the `dark` class on `<html>`, which activates Tailwind's `dark:` variants across every component.

2. **Parsing pipeline (`useMarkdown.js`)** — on every keystroke, `marked.parse(md)` converts Markdown to raw HTML, then `DOMPurify.sanitize()` strips any unsafe tags before the string is passed to `dangerouslySetInnerHTML`.

3. **Preview rendering (`Preview.jsx`)** — after each HTML update, a `useEffect` runs `hljs.highlightElement()` on every `<code>` block and injects `target="_blank" rel="noopener noreferrer"` on all links. A separate effect swaps a `<link>` tag in `<head>` to switch the highlight.js CSS theme (github vs github-dark) when the user toggles dark mode.

4. **Scroll sync (`App.jsx → Editor.jsx`)** — the textarea fires `onScroll`, which maps the editor's scroll percentage to the same percentage in the preview container.

5. **Drag to resize (`App.jsx → Divider.jsx`)** — `mousedown` on the divider starts a `document` `mousemove` listener that calculates a new flex ratio from cursor position, clamped to 20%–80%.

6. **Export** — `.md` downloads the raw textarea content as a Markdown file. `.html` calls `buildStandaloneHtml()` in `utils/download.js`, which wraps the rendered HTML in a complete HTML document with the appropriate hljs CSS link and inline styles, then triggers a Blob download.

## Color Palette

The app uses a warm, sepia-inspired palette in light mode, switching to a near-black dark mode:

| Token | Light | Dark |
|-------|-------|------|
| Background | `#f3f2ee` | `#0f1117` |
| Panel | `#fbfaf7` | `#15171a` |
| Text | `#1f1d1a` | `#d4d0c8` |
| Accent | `#2f5fd0` | `#2f5fd0` |
| Link (preview) | `#2f5fd0` | `#7aa2ff` |
