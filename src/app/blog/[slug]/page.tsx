import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/data/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title} | BuildWithBhumika`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <Link
        href="/blog"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Back to Blog
      </Link>
      <h1 className="mt-6 text-4xl font-bold">{post.title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        {post.date} · {post.readTime}
      </p>
      <article className="prose prose-neutral mt-8 dark:prose-invert">
        <p>{post.content}</p>
      </article>
    </main>
  );
}
