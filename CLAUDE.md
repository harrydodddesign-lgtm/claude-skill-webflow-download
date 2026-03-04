# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a single self-contained HTML file (`webflow-skill-card_3.html`) — a visual skill card showcasing a Webflow Custom Code skill for Claude. No build process, package manager, or tooling is required.

## Architecture

Everything lives in one file: HTML structure, a `<style>` block with all CSS, and no JavaScript.

**Layout sections (top to bottom):**
1. Modal titlebar header
2. Editor pane — breadcrumb nav + headline/subtext
3. Terminal preview — simulates a CLI with animated cursor showing YAML skill config
4. Features grid — 2-column, 6 cards describing the skill's behaviours
5. Footer — CTA text + Webflow/Ooho logo
6. Action bar — mock CLI command + Webflow logo

**Fonts (loaded from Google Fonts):**
- Bricolage Grotesque — display headlines
- DM Mono — monospace/code elements
- Inter — body text

**Key CSS patterns:**
- Responsive headline via `clamp()`
- Blinking cursor via `@keyframes blink`
- Color palette centered on `#1a1a2e` (dark navy) with `#4353ff` accent blue

## Editing

Open `webflow-skill-card_3.html` directly in a browser to preview. No compilation step needed.
