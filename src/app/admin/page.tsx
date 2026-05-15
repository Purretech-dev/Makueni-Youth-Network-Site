import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { createPostAction, logoutAction } from "./actions";

type Post = {
  id: number;
  title: string;
  category: string;
  published_at: Date | null;
};

type Message = {
  id: number;
  full_name: string;
  email: string;
  topic: string;
  message: string;
  created_at: Date;
};

async function getDashboardData() {
  const [posts] = await db.query(
    "SELECT id, title, category, published_at FROM posts ORDER BY created_at DESC LIMIT 10"
  );
  const [messages] = await db.query(
    `SELECT id, full_name, email, topic, message, created_at
     FROM contact_messages
     ORDER BY created_at DESC
     LIMIT 10`
  );

  return {
    posts: posts as Post[],
    messages: messages as Message[]
  };
}

export default async function AdminPage() {
  await requireAdmin();
  const { posts, messages } = await getDashboardData();

  return (
    <main className="admin-shell">
      <div className="section-head">
        <div>
          <p className="eyebrow">Admin dashboard</p>
          <h1>Manage updates and messages.</h1>
        </div>
        <form action={logoutAction}>
          <button className="button ghost" type="submit">
            Sign Out
          </button>
        </form>
      </div>

      <section className="grid two">
        <form className="card form" action={createPostAction}>
          <h2>Create update</h2>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" required maxLength={180} />
          </div>
          <div className="field">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" required>
              <option value="news">News</option>
              <option value="event">Event</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="publishedAt">Publish date</label>
            <input id="publishedAt" name="publishedAt" type="datetime-local" />
          </div>
          <div className="field">
            <label htmlFor="excerpt">Excerpt</label>
            <textarea id="excerpt" name="excerpt" required maxLength={500} />
          </div>
          <div className="field">
            <label htmlFor="content">Content</label>
            <textarea id="content" name="content" required maxLength={20000} />
          </div>
          <button className="button" type="submit">
            Publish
          </button>
        </form>

        <div className="card">
          <h2>Recent messages</h2>
          {messages.length ? (
            <table className="table">
              <tbody>
                {messages.map((message) => (
                  <tr key={message.id}>
                    <td>
                      <strong>{message.full_name}</strong>
                      <p>{message.email}</p>
                      <p>{message.topic}</p>
                    </td>
                    <td>{message.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No messages yet.</p>
          )}
        </div>
      </section>

      <section className="card" style={{ marginTop: 18 }}>
        <h2>Recent posts</h2>
        {posts.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Published</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td>{post.title}</td>
                  <td>{post.category}</td>
                  <td>{post.published_at ? post.published_at.toLocaleDateString() : "Draft"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No posts yet.</p>
        )}
      </section>
    </main>
  );
}
