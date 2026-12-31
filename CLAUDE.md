# This is a Nimbus app

Created from the Nimbus template by `create_nimbus_app`, and deployed by Nimbus —
not by another platform's CLI, not by a GitHub Action in this repo.

**Everything that touches the platform goes through the Nimbus MCP server**, which
carries the caller's identity — the only thing that tells Nimbus which organization
and which app a request belongs to. Any connection to it works: the Nimbus connector,
or the `nimbus` plugin
([`lanzark/nimbus-plugin`](https://github.com/lanzark/nimbus-plugin)) that
`.claude/settings.json` enables in Claude Code. If you have no Nimbus tools, stop and
ask the user to connect Nimbus (in Claude Code: `/plugin install nimbus@lanzark`, then
`/mcp`) — never reach for `gh`, a personal access token, or another deploy tool
instead.

**The MCP server describes itself.** Its own instructions and prompts are the
authority on which tools exist and how to create, configure, clone, push and ship an
app; read them there rather than assuming a flow from this file. Guidance that lives
in the server reaches every app and every client at once — a copy pinned here would
go stale the moment the platform changes.

Two facts about this repository that the server cannot know:

- **`.nimbus.yml`** at the root decides how this app is built. Keep it minimal:
  `build.strategy: auto` is right unless the app genuinely needs a Dockerfile, in
  which case rename `Dockerfile.example` and set `strategy: dockerfile`.
- **Never commit a secret.** `.env*` is gitignored and `.claude/settings.json`
  denies reading it. Configuration belongs in Nimbus, where values are stored
  encrypted and are never readable back.

## Code quality

This is a real product surface, not a scaffold — leave it looking deliberate.

- Build with the App Router under `src/app`. Server Components by default; add
  `"use client"` only where interactivity actually requires it.
- Build with **shadcn/ui**. Its components are this app's own files, in
  `src/components/ui`: use them, and add another with `npx shadcn@latest add <name>`
  (docs: https://ui.shadcn.com/docs/components). `src/app/page.tsx`,
  and `app-shell.tsx`, `page-header.tsx` and `data-table.tsx` in `src/components`, are
  examples to build from.
- A list of records is a `DataTable`: where there is no room for a table, as on a phone, each
  record is a card, so nothing is cut off. Its first column is the card's title.
- `@lanzark/nimbus-theme` (CSS only) gives those components the Nimbus look as they
  are. To make one different, pass `className` or edit its file: what you write wins.
  It adds `tone-success`, `tone-warning`, `tone-danger` and `tone-accent` for a
  `Badge` or `Alert`, and `page-title` and `eyebrow`. More in
  `node_modules/@lanzark/nimbus-theme/README.md`.
- The company's second color is `bg-brand text-brand-foreground`: the top bar has it, and
  one more large area may. Never a status or small text.
- The brand's colors live only in `src/app/globals.css`, as shadcn variables. Anywhere
  else use its classes (`bg-card`, `text-muted-foreground`…), never a color literal.
  Style with Tailwind v4 (configured via `@tailwindcss/postcss`); keep dark mode working.
- Prefer fewer, simpler layouts over clever ones. No broken spacing, no misaligned
  elements, no placeholder copy left behind.
- `npm run build` must pass before you push — it is the same build Nimbus runs, so a
  failure here is a failed deploy. `npm run lint` before committing.
- This template uses **npm**, not pnpm. Keep `package-lock.json` committed and in
  sync; both build strategies install from it.
- The app must listen on `$PORT`. `next start` reads it — never hardcode a port.
- `/api/health` is a plain liveness endpoint. Keep it cheap and dependency-free — it
  has to answer on a container that has only just booted.

## Branding / favicon

When applying organization branding from `get_company_branding` /
`nimbus://design-guide`:

- If `favicon_url` is set, download it to `src/app/icon.png` (or `icon.svg` /
  `icon.ico` matching the file type).
- **Never** add `src/app/favicon.ico` — the App Router always injects that file and
  it will override `icon.*` in the browser tab.
- If `favicon_url` is empty, keep this template's Nimbus `src/app/icon.svg`.

@AGENTS.md
