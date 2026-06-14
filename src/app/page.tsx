import { BlogHeader } from "@/components/BlogHeader";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-full bg-zinc-50 dark:bg-black">
      <BlogHeader />
      <main className="mx-auto max-w-3xl px-6 py-12">
        <section className="space-y-12">
          {posts.length > 0 ? (
            posts.map((post) => <PostCard key={post.slug} post={post} />)
          ) : (
            <p className="text-center text-zinc-500 dark:text-zinc-400">
              ยังไม่มีบทความ — เพิ่มไฟล์ Markdown ใน{" "}
              <code className="rounded bg-zinc-200 px-1.5 py-0.5 text-sm dark:bg-zinc-800">
                content/posts/
              </code>
            </p>
          )}
        </section>
        <footer className="mt-16 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          © {new Date().getFullYear()} {siteConfig.author}
        </footer>
      </main>
    </div>
  );
}
