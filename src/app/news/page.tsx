import Link from "next/link";
import { db } from "@/lib/db";

type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: "news" | "event";
  published_at: Date | null;
};

export const metadata = {
  title: "News & Events | Makueni Youth Network"
};

async function getPosts() {
  try {
    const [rows] = await db.query(
      `SELECT id, title, slug, excerpt, category, published_at
       FROM posts
       WHERE published_at IS NOT NULL AND published_at <= NOW()
       ORDER BY published_at DESC
       LIMIT 12`
    );
    return rows as Post[];
  } catch {
    return [];
  }
}

export default async function NewsPage() {
  const posts = await getPosts();

  return (
    <main>
      <section className="section">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <p className="eyebrow">News & events</p>
              <h1>Updates from programs, partnerships, and youth activities.</h1>
            </div>
          </div>
          {posts.length ? (
            <div className="grid three">
              {posts.map((post) => (
                <article className="card" key={post.id}>
                  <p className="eyebrow">{post.category}</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link className="button ghost" href={`/news/${post.slug}`}>
                    Read More
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="card">
              <h3>No updates yet</h3>
              <p>News and events added through the admin dashboard will appear here.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
