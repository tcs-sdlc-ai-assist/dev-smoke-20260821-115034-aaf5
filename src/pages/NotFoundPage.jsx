import { Link } from 'react-router-dom';
import { routes } from '../lib/routes.js';

/** Render a recovery path for unknown SPA routes.
 *
 * Returns:
 *   A not-found page with a home link.
 */
export default function NotFoundPage() { return <main className="mx-auto max-w-2xl px-4 py-14"><h1 className="text-3xl font-bold">Page not found</h1><Link className="mt-5 inline-block text-indigo-700 underline" to={routes.home}>Go home</Link></main>; }
