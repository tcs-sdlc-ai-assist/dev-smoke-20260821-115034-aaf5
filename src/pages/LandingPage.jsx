import { Link } from 'react-router-dom';
import LatestPostsPreview from '../components/LatestPostsPreview.jsx';
import { getLatestPosts } from '../lib/blogData.js';
import { routes } from '../lib/routes.js';

/** Render the public landing page using defensively read local post data.
 *
 * Returns:
 *   The hero, feature statements, and latest-post preview.
 */
export default function LandingPage() {
  const posts = getLatestPosts();
  return <main className="mx-auto max-w-6xl px-4 py-10"><section className="rounded-2xl bg-indigo-700 px-6 py-14 text-white md:px-12"><p className="font-semibold uppercase tracking-wider text-indigo-200">A local-first blog community</p><h1 className="mt-3 max-w-2xl text-4xl font-bold md:text-5xl">Read, write, and share ideas that matter.</h1><p className="mt-5 max-w-xl text-lg text-indigo-100">Ink &amp; Insight is a focused space for readers and contributors, with role-aware navigation that stays simple and fast.</p><Link to={routes.login} className="mt-7 inline-block rounded bg-white px-5 py-3 font-semibold text-indigo-800 hover:bg-indigo-50">Explore the community</Link></section><section aria-labelledby="features-heading" className="my-10"><h2 id="features-heading" className="text-2xl font-bold">Made for clear thinking</h2><div className="mt-4 grid gap-4 md:grid-cols-3">{[['Fast navigation','Move through the SPA without page reloads.'],['Role-aware access','See only the tools appropriate to your role.'],['Local by design','Preview posts from browser data with safe fallbacks.']].map(([title, text]) => <article key={title} className="rounded-xl bg-white p-5 shadow-sm"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-slate-600">{text}</p></article>)}</div></section><LatestPostsPreview posts={posts} /></main>;
}
