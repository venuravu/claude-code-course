# HookHub: MVP Spec

## Overview

HookHub is a website for browsing cool open source Claude Code hooks. Hooks are scattered across GitHub; HookHub shows a curated set on one page, each linking to its repository.

## Background: what is a hook?

A hook is a user-configured handler, often a shell command, that Claude Code runs automatically at a point in its lifecycle, such as before a tool call (`PreToolUse`), after one (`PostToolUse`), or when Claude finishes responding (`Stop`). People use hooks to block risky commands, format code, send notifications and more. See the [hooks reference](https://code.claude.com/docs/en/hooks).

## Goal

A visitor can open the main page, scan the hooks, and click through to any hook's GitHub repo.

## Scope

**In:** one page at `/` showing all hooks in a responsive grid.

**Out:** search, filtering, sorting, detail pages, submissions, accounts, ratings, a database or CMS, live GitHub data, and installing hooks.

## Data model

| Field | Type | Rules |
|---|---|---|
| `name` | string | Required; display name |
| `category` | one of the categories below | Required; exactly one |
| `description` | string | Required; one plain sentence, about 140 characters max |
| `repoUrl` | string | Required; unique public `https://github.com/<owner>/<repo>` URL |

Each entry is one repository, which may hold a single hook or a collection. `repoUrl` identifies the entry.

Hooks live in a typed file, `src/data/hooks.ts`, and display in file order. Adding a hook means editing that file.

### Categories

A category describes what the hook is for, not which lifecycle event it uses. Claude Code has more than 30 hook events, and many repos use several.

| Category | Covers |
|---|---|
| Safety | Blocking risky commands, protecting files and secrets |
| Code Quality | Formatting, linting, type checks |
| Notifications | Desktop, chat, sound and voice alerts |
| Observability | Logging and monitoring sessions |
| Productivity | Prompt, context and workflow helpers |
| Collections | Repos with many hooks across purposes |

### Seed data

All repos were confirmed public and not archived on 2027-01-02. Descriptions are based on each repo's README and GitHub description.

| Name | Category | Description | Repo |
|---|---|---|---|
| Claude Code Guardrails | Safety | Prevents accidental code loss with branch protection, automatic checkpoints and safe commit squashing. | [wangbooth/Claude-Code-Guardrails](https://github.com/wangbooth/Claude-Code-Guardrails) |
| Lasso Claude Hooks | Safety | Scans files, web pages and command output for prompt injection and warns Claude about suspicious content. | [lasso-security/claude-hooks](https://github.com/lasso-security/claude-hooks) |
| Dippy | Safety | Auto-approves safe shell commands while still prompting for anything destructive. | [ldayton/Dippy](https://github.com/ldayton/Dippy) |
| Plankton | Code Quality | Formats and lints every file Claude edits, then has Claude fix the remaining violations. | [alexfazio/plankton](https://github.com/alexfazio/plankton) |
| TypeScript Hooks | Code Quality | Quality checks for React, VS Code extension and Node.js TypeScript projects. | [bartolli/claude-code-typescript-hooks](https://github.com/bartolli/claude-code-typescript-hooks) |
| Claude Hooks | Code Quality | Python hooks that enforce clean code standards and check package age before installs. | [decider/claude-hooks](https://github.com/decider/claude-hooks) |
| Claude Code Notification | Notifications | Shows native desktop notifications with custom sounds on macOS, Windows and Linux. | [wyattjoh/claude-code-notification](https://github.com/wyattjoh/claude-code-notification) |
| Voice Hooks | Notifications | Plays sounds on session start, tool use, agent responses and other hook events. | [shanraisshan/claude-code-hooks](https://github.com/shanraisshan/claude-code-hooks) |
| Multi-Agent Observability | Observability | Captures hook events and shows the activity of multiple Claude Code agents in real time. | [disler/claude-code-hooks-multi-agent-observability](https://github.com/disler/claude-code-hooks-multi-agent-observability) |
| Prompt Improver | Productivity | Adds useful context to prompts and asks clarifying questions when a request is vague. | [severity1/claude-code-prompt-improver](https://github.com/severity1/claude-code-prompt-improver) |
| Hooks Mastery | Collections | Example hooks for learning how to control Claude Code across its lifecycle. | [disler/claude-code-hooks-mastery](https://github.com/disler/claude-code-hooks-mastery) |
| Claude Code Hooks | Collections | An installable plugin marketplace of hooks for safety, cost, observability and productivity. | [karanb192/claude-code-hooks](https://github.com/karanb192/claude-code-hooks) |

## Main page

- **Header:** "HookHub" and a one-line tagline.
- **Grid:** 1 column on mobile, 2 on tablet, 3 on desktop; equal-height cards within a row.
- **Card:** name, category badge, description, and a "View on GitHub" link that opens the repo in a new tab.
- **Note:** a short line telling visitors to review a hook's code before installing it, since hooks can run commands on their machine.
- **Theme:** light and dark mode follow the system setting.
- **Accessibility:** links work by keyboard, with visible focus and an accessible name that includes the hook's name.

## Technical notes

- Uses the existing stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4.
- The page is a static Server Component with no client-side JavaScript of its own.
- Project rules call for `src/app` and `src/components`, so move the scaffold's `app/` under `src/` and update the `@/*` path alias.
- Components: `hook-grid.tsx` and `hook-card.tsx` in `src/components`.

## Acceptance criteria

1. `/` shows every entry in the data file, each with its name, category, description and repo link.
2. Every link opens the correct GitHub repo in a new tab.
3. The grid shows 1, 2 and 3 columns at 375, 768 and 1280 px, with no horizontal scrolling.
4. Adding a valid entry to the data file adds a card with no other change.
5. A missing field or unknown category fails the type check.
6. `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## Possible next steps

Category filter, search, GitHub stars, community submissions.
