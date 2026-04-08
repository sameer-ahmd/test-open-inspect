import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="mb-8">
          <h2 className="text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400 uppercase">
            The AI Coding Agent for Developers
          </h2>
        </div>
        <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left mb-12">
          <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50">
            Build Faster with OpenCode
          </h1>
          <p className="max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400">
            OpenCode is an AI-powered CLI tool that helps you solve bugs, add features, refactor code, and automate software engineering tasks. Work smarter, not harder.
          </p>
          <p className="max-w-2xl text-lg leading-7 text-zinc-500 dark:text-zinc-500">
            From intelligent code analysis to automated implementation, OpenCode accelerates your development workflow and helps you focus on what matters most.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-12">
          <div className="flex flex-col gap-3 p-6 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
            <h3 className="text-lg font-semibold text-black dark:text-zinc-50">Intelligent Code Analysis</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              OpenCode understands your codebase and provides targeted solutions for bugs, performance issues, and refactoring opportunities.
            </p>
          </div>
          <div className="flex flex-col gap-3 p-6 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
            <h3 className="text-lg font-semibold text-black dark:text-zinc-50">Automated Implementation</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Get features built automatically. OpenCode writes code, runs tests, and creates pull requests for you.
            </p>
          </div>
          <div className="flex flex-col gap-3 p-6 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
            <h3 className="text-lg font-semibold text-black dark:text-zinc-50">Integration Ready</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Works seamlessly with your existing development workflow via CLI, Slack, and VS Code integration.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row w-full sm:w-auto">
          <a
            className="flex h-12 w-full items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 px-8 md:w-auto"
            href="https://opencode.ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Started with OpenCode
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-zinc-300 text-black transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-50 dark:hover:bg-zinc-900 px-8 md:w-auto"
            href="https://opencode.ai/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the Docs
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 w-full text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            OpenCode is the open-source AI coding agent that helps teams build faster and smarter.
          </p>
        </div>
      </main>
    </div>
  );
}
