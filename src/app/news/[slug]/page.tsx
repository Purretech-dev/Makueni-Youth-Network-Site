import { notFound } from "next/navigation";
import { db } from "@/lib/db";

type Post = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  published_at: Date | null;
};

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [rows] = await db.query(
    `SELECT title, excerpt, content, category, published_at
     FROM posts
     WHERE slug = :slug AND published_at IS NOT NULL AND published_at <= NOW()
     LIMIT 1`,
    { slug }
  );
  const post = (rows as Post[])[0];
  if (!post) notFound();

  return (
    <main>
      <article className="section">
        <div className="section-inner" style={{ maxWidth: 820 }}>
          <p className="eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          {post.content.split("\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
