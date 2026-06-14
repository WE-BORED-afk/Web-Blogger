import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

type PostCardProps = {
  post: PostMeta;
};

function formatDate(date: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="group">
      <Link href={`/${post.slug}`} className="block">
        <time
          dateTime={post.date}
          className="text-sm text-zinc-500 dark:text-zinc-400"
        >
          {formatDate(post.date)}
        </time>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
          {post.title}
        </h2>
        {post.excerpt ? (
          <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
            {post.excerpt}
          </p>
        ) : null}
        <span className="mt-4 inline-block text-sm font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors group-hover:decoration-zinc-500 dark:text-zinc-100 dark:decoration-zinc-600">
          อ่านต่อ
        </span>
      </Link>
    </article>
  );
}
