# Harness Home Design

Date: 2026-08-26
Status: agreed in chat, hero phase approved

## Context

Portfolio redesign (same codebase, current visual language kept). Direction: AI-themed but portfolio-first, tiered audience (fast recruiters + deep-reading engineers). The OS/desktop metaphor is being retired over time.

## Decisions

1. **Harness-as-hero home page** — command input pinned at page bottom with mock status line (mode, model, effort, token usage). Mouse/touch first-class; keyboard as accelerator. No dead ends for GUI-first users.
2. **Identity block** (image + name + subheading) stays top-left-ish on the home page, above the fold.
3. **Command panel** — opencode-style panel on Ctrl+P with filterable toggle actions replaces the floating icon sidebar (`Toolbar`) and old `CommandPallete` (Ctrl+K).
4. **CLI view removed** — CommandLineInterface, cli/gui state, Ctrl+I, and exclusive CLI libs are deleted in this phase.
5. **Middle ground** — conventional scrolling content and nav remain so GUI-first users are never forced through the input.
6. **Engineering pages per project** (later phases) — paper-style: Abstract → Method (reasoning traces + red-team block) → Results → References (numbered GitHub citations).
7. **Content model** — typed content files per project powering cards, pages, search, citations.
8. **Search over own work** replaces chat/RAG (#2 > #8).
9. **Defer** — chips for sections that don't exist yet; no dead-end navigation.

## Build order

1. Hero page + harness input (this plan)
2. Routing skeleton + content model migration
3. Projects cards → engineering pages with citations
4. Search, model-card about, streaming polish
5. `llms.txt` + JSON-LD
