export const hookCategories = [
  "Safety",
  "Code Quality",
  "Notifications",
  "Observability",
  "Productivity",
  "Collections",
] as const;

export type HookCategory = (typeof hookCategories)[number];

export interface Hook {
  name: string;
  category: HookCategory;
  /** One plain sentence, about 140 characters max. */
  description: string;
  /** Identifies the entry, so it must be unique. */
  repoUrl: `https://github.com/${string}/${string}`;
}

/** Shown on the main page in this order. */
export const hooks: Hook[] = [
  {
    name: "Claude Code Guardrails",
    category: "Safety",
    description:
      "Prevents accidental code loss with branch protection, automatic checkpoints and safe commit squashing.",
    repoUrl: "https://github.com/wangbooth/Claude-Code-Guardrails",
  },
  {
    name: "Lasso Claude Hooks",
    category: "Safety",
    description:
      "Scans files, web pages and command output for prompt injection and warns Claude about suspicious content.",
    repoUrl: "https://github.com/lasso-security/claude-hooks",
  },
  {
    name: "Dippy",
    category: "Safety",
    description:
      "Auto-approves safe shell commands while still prompting for anything destructive.",
    repoUrl: "https://github.com/ldayton/Dippy",
  },
  {
    name: "Plankton",
    category: "Code Quality",
    description:
      "Formats and lints every file Claude edits, then has Claude fix the remaining violations.",
    repoUrl: "https://github.com/alexfazio/plankton",
  },
  {
    name: "TypeScript Hooks",
    category: "Code Quality",
    description:
      "Quality checks for React, VS Code extension and Node.js TypeScript projects.",
    repoUrl: "https://github.com/bartolli/claude-code-typescript-hooks",
  },
  {
    name: "Claude Hooks",
    category: "Code Quality",
    description:
      "Python hooks that enforce clean code standards and check package age before installs.",
    repoUrl: "https://github.com/decider/claude-hooks",
  },
  {
    name: "Claude Code Notification",
    category: "Notifications",
    description:
      "Shows native desktop notifications with custom sounds on macOS, Windows and Linux.",
    repoUrl: "https://github.com/wyattjoh/claude-code-notification",
  },
  {
    name: "Voice Hooks",
    category: "Notifications",
    description:
      "Plays sounds on session start, tool use, agent responses and other hook events.",
    repoUrl: "https://github.com/shanraisshan/claude-code-hooks",
  },
  {
    name: "Multi-Agent Observability",
    category: "Observability",
    description:
      "Captures hook events and shows the activity of multiple Claude Code agents in real time.",
    repoUrl: "https://github.com/disler/claude-code-hooks-multi-agent-observability",
  },
  {
    name: "Prompt Improver",
    category: "Productivity",
    description:
      "Adds useful context to prompts and asks clarifying questions when a request is vague.",
    repoUrl: "https://github.com/severity1/claude-code-prompt-improver",
  },
  {
    name: "Hooks Mastery",
    category: "Collections",
    description:
      "Example hooks for learning how to control Claude Code across its lifecycle.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
  },
  {
    name: "Claude Code Hooks",
    category: "Collections",
    description:
      "An installable plugin marketplace of hooks for safety, cost, observability and productivity.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
];
