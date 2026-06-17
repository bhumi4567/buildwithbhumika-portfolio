import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata = {
  title: "Blog | BuildWithBhumika",
  description: "Insights on web development, AI, and freelancing.",
};

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
      <SectionHeading
        label="Blog"
        title="Latest Articles"
        description="Tips, tutorials, and insights from my development journey."
      />

      <ul className="mt-16 space-y-8">
        {blogPosts.map((post) => (
          <li key={post.slug} className="border-b border-border pb-8">
            <Link href={`/blog/${post.slug}`} className="group">
              <h2 className="text-xl font-semibold group-hover:text-primary">
                {post.title}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {post.date} · {post.readTime}
              </p>
              <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
