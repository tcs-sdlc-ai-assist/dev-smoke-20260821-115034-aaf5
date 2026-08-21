import { Link, useLocation } from 'react-router-dom';
import { routes } from '../lib/routes.js';

/** Explain that authentication is provided by the external sibling cluster.
 *
 * Returns:
 *   A friendly login handoff page.
 */
export default function LoginPage() { const location = useLocation(); return <main className="mx-auto max-w-2xl px-4 py-14"><h1 className="text-3xl font-bold">Log in</h1><p className="mt-3 text-slate-600">Authentication is provided by the account module. {location.state?.from ? `Sign in to continue to ${location.state.from}.` : 'Sign in to access your workspace.'}</p><Link className="mt-6 inline-block rounded bg-indigo-700 px-4 py-2 font-semibold text-white" to={routes.home}>Return home</Link></main>; }
