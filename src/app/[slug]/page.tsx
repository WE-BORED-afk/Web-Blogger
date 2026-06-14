import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogHeader } from "@/components/BlogHeader";
import { getPostBySlug, getPostHtml, getPostSlugs } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function formatDate(date: string) {
  if (!date) return "";

  return new Intl.DateTimeFormat("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "ไม่พบบทความ" };
  }

  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const contentHtml = await getPostHtml(slug);

  if (!post || !contentHtml) {
    notFound();
  }

  return (
    <div className="min-h-full bg-zinc-50 dark:bg-black">
      <BlogHeader />
      <main className="mx-auto max-w-3xl px-6 py-12">
        <Link
          href="/"
          className="text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          ← กลับไปหน้าบล็อก
        </Link>

        <article className="mt-8">
          <header>
            <time
              dateTime={post.date}
              className="text-sm text-zinc-500 dark:text-zinc-400"
            >
              {formatDate(post.date)}
            </time>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              {post.title}
            </h1>
            {post.excerpt ? (
              <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                {post.excerpt}
              </p>
            ) : null}
          </header>

          <div
            className="prose prose-zinc mt-10 max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </article>
      </main>
    </div>
  );
}
