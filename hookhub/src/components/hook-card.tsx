import type { Hook, HookCategory } from "@/data/hooks";

interface HookCardProps {
  hook: Hook;
}

export function HookCard({ hook }: HookCardProps) {
  return (
    <article className="relative flex h-full flex-col items-start rounded-lg border border-zinc-200 p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-lg font-semibold wrap-anywhere">{hook.name}</h2>
      <p
        className={`mt-2 rounded px-2 py-0.5 text-xs font-medium ${categoryStyles[hook.category]}`}
      >
        {hook.category}
      </p>
      <p className="mt-4 mb-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {hook.description}
      </p>
      <a
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto rounded-sm text-sm font-medium underline decoration-zinc-400 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
      >
        View on GitHub
        <span className="sr-only">: {hook.name} (opens in a new tab)</span>
      </a>
    </article>
  );
}

const categoryStyles: Record<HookCategory, string> = {
  Safety: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  "Code Quality":
    "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
  Notifications:
    "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300",
  Observability:
    "bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300",
  Productivity:
    "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  Collections: "bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200",
};
