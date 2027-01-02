import { HookGrid } from "@/components/hook-grid";
import { hooks } from "@/data/hooks";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:py-16">
      <header>
        <h1 className="text-4xl font-semibold tracking-tight">HookHub</h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
          Browse open source hooks for Claude Code.
        </p>
      </header>
      <main className="mt-8">
        <p className="mb-8 text-sm text-zinc-600 dark:text-zinc-400">
          Hooks can run commands on your machine. Review a hook&apos;s code
          before installing it.
        </p>
        <HookGrid hooks={hooks} />
      </main>
    </div>
  );
}
