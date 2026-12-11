# Linux & Embedded Systems Knowledge Base

A structured documentation site that takes an engineer from Linux fundamentals to Linux kernel, device-driver, embedded-Linux and USB development (host, gadget, DRD, role switch, Type-C, USB manager architecture).

- **153 topics** in 8 modules, written in English against **Linux 6.12 LTS**, with version notes where APIs changed
- Every topic follows the same structure: learning objectives, concepts, architecture, Mermaid diagrams, implementation, code, commands, testing, debugging, common problems, related topics and references
- Full-text search (Pagefind), dark/light theme, learning progress, bookmarks, table of contents, copy buttons on code blocks
- Static site: no backend, and all user data stays in the browser's `localStorage`

| #   | Module                   | Topics |
| --- | ------------------------ | ------ |
| 01  | Linux Fundamentals       | 16     |
| 02  | Linux System Programming | 14     |
| 03  | Linux Kernel             | 20     |
| 04  | Linux Device Driver      | 20     |
| 05  | Embedded Linux           | 15     |
| 06  | USB Development          | 34     |
| 07  | Linux System Services    | 14     |
| 08  | Linux Debugging          | 20     |

## Requirements

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm 10+

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build and preview

```bash
npm run build      # type-check, build the content index, run vite build, generate the search index
npm run preview    # serve dist/ on http://localhost:4173
```

`npm run build` writes a fully static site to `dist/`, including the Pagefind search index in `dist/pagefind/` and a `404.html` copy of `index.html` so deep links work on static hosts.

## Scripts

| Script              | Purpose                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run dev`       | Development server with hot reload (runs `index` first)                                                |
| `npm run build`     | Production build into `dist/`                                                                          |
| `npm run preview`   | Serve the production build locally                                                                     |
| `npm run index`     | Rebuild `src/generated/docs-index.json` and the Pagefind index; fails on broken related/internal links |
| `npm run check`     | Compile every MDX file, validate tables, flag placeholders and thin topics                             |
| `npm run typecheck` | TypeScript check only                                                                                  |

Set `ALLOW_MISSING=1` to let `npm run index` pass while you write topics that other pages already link to.

## Project structure

```
docs/
  modules.json                 # module order, titles, descriptions, levels
  <module-slug>/NN-<slug>.mdx  # one file per topic; NN sets the order
plugins/                       # remark-mermaid, extra Shiki grammars (devicetree, kconfig)
scripts/                       # content index, search index, content checker
src/
  components/                  # Header, Sidebar, Search, CodeBlock, MermaidDiagram, Callout, ...
  layouts/                     # Site and docs layouts
  pages/                       # Home, Documentation, Topic, Progress, Bookmarks, About
  hooks/ lib/ styles/
public/                        # static assets (favicon)
```

## Writing content

Each topic is an MDX file at `docs/<module>/NN-<slug>.mdx`. Its id is `<module>/<slug>` and its URL is `/docs/<module>/<slug>`.

```mdx
---
title: USB Role Switch
description: One or two sentences used for cards, search and meta tags.
difficulty: Advanced # Beginner | Intermediate | Advanced
kernelVersion: '6.12 LTS'
lastUpdated: 2026-12-11
objectives:
    - What the reader will be able to do.
related:
    - usb-development/usb-drd # topic ids; the build fails if one does not exist
references:
    - 'Book or document title — https://...'
---

## Overview

...
```

Conventions:

- Do not write an H1 heading; the page renders the title. H2/H3 headings feed the table of contents.
- Diagrams: fenced code blocks with the language `mermaid`. Avoid `#`, `;` and HTML entities inside labels and messages, and do not name a state `Default`.
- Code blocks support a title: ` ```c title="driver.c" `.
- Callouts: `<Callout type="note|tip|warning|danger|version|verify">...</Callout>`. Use `version` for API changes between kernel releases and `verify` for facts that should be checked against current upstream sources.
- In prose, put `{`, `}` and `<` inside backticks (MDX treats them as JSX). In table cells, escape `|` as `\|`.
- Link to other topics with absolute paths such as `[xHCI](/docs/usb-development/xhci)`.
- Quote YAML values that contain `: `.

Run `npm run check` and `npm run build` before committing.

## Deployment (GitHub Pages)

The site can be served from a sub-path. Set `BASE_PATH` at build time:

```bash
BASE_PATH=/Linux-Embedded-Knowledge-Base/ npm run build
```

`.github/workflows/deploy.yml` builds with the repository name as the base path and publishes `dist/` to GitHub Pages on every push to `main`. In the repository settings, go to **Pages** and set the source to **GitHub Actions**.

Any other static host works too: upload `dist/` and configure it to serve `index.html` (or the generated `404.html`) for unknown paths.

## Content sources and accuracy

The material is original writing based on the Linux kernel documentation, specifications (USB-IF, D-Bus, Devicetree), project manuals (systemd, U-Boot, Yocto, Buildroot) and the books listed in each topic's references. It does not reproduce copyrighted text. Kernel APIs are checked against Linux 6.12 LTS. Where behavior differs between versions, a version callout says so. When in doubt, the kernel source and the documentation of your exact kernel version are authoritative.
