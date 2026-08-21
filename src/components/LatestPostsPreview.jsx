import Avatar from './Avatar.jsx';

/** Render a resilient preview of recent posts.
 *
 * Args:
 *   posts: The already ordered post preview entries.
 * Returns:
 *   A latest-posts section or an empty-state message.
 */
export default function LatestPostsPreview({ posts }) {
  if (!Array.isArray(posts) || posts.length === 0) return <section aria-labelledby="latest-heading" className="rounded-xl bg-white p-6 shadow-sm"><h2 id="latest-heading" className="text-2xl font-bold">Latest posts</h2><p className="mt-3 text-slate-600">No posts available yet. Check back soon for fresh ideas.</p></section>;
  return <section aria-labelledby="latest-heading" className="rounded-xl bg-white p-6 shadow-sm"><h2 id="latest-heading" className="text-2xl font-bold">Latest posts</h2><div className="mt-4 grid gap-4 md:grid-cols-3">{posts.map((post) => <article key={post.id} className="rounded-lg border border-slate-200 p-4"><h3 className="font-semibold text-indigo-800">{post.title}</h3><p className="mt-3 flex items-center gap-2 text-sm text-slate-600"><Avatar role={post.author?.role} /> {post.author?.username || 'Unknown author'}</p></article>)}</div></section>;
}
