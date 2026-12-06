# AGENTS.md -- dopepod (dop3pod)

This file provides context and instructions for AI coding agents working on this project.
It follows the AGENTS.md open standard (https://agents.md).

## Project Overview

**dopepod** is a static, zero-backend podcast player built with TypeScript, Svelte, and Vite, deployed to GitHub Pages. A scheduled GitHub Action builds the daily catalog and monthly directory JSON into `public/data/`.

## Verification

Needs Node 22.18 or newer:

```sh
npm test
npm run build
```

## Rules

1. **Authorship and attribution:** Commits are authored only by Santtu Nykänen. Never add `Co-authored-by` / `Co-Authored-By` trailers, `Generated with ...` footers, or any AI/agent/tool acknowledgements anywhere (commits, pull requests, code, or docs).
2. **Branching:** Work on a feature branch and open a pull request. Never push directly to `master`.
3. **Visual design and prose (no generic AI/vibecoding tropes):** Preserve dopepod's distinctive retro-hi-fi teal/cream Orbitron + Exo 2 aesthetic (crisp `2px` panel frames, `4px` corners, tactile dial/controls). Avoid telltale AI-slop UI tropes (thick colored left- or top-borders on rounded dark cards, glowing neon borders/dots, generic gradient-text headings, cluttered pill-badge walls) and AI prose tropes (em-dash overuse, generic buzzwords like "delve"/"seamless"/"elevate", "not just X, it's Y").
