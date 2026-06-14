import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function BlogHeader() {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-8">
        <Link href="/" className="group">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
            {siteConfig.name}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {siteConfig.description}
          </p>
        </Link>
      </div>
    </header>
  );
}
