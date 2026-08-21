import { Link, NavLink } from 'react-router-dom';
import Avatar from './Avatar.jsx';
import { routes } from '../lib/routes.js';

/** Render global navigation that changes safely according to the current user.
 *
 * Args:
 *   user: A normalized session user or null.
 * Returns:
 *   The application header and navigation links.
 */
export default function Navbar({ user }) {
  const linkClass = ({ isActive }) => `rounded px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-100 text-indigo-800' : 'text-slate-700 hover:bg-slate-100'}`;
  return <header className="border-b border-slate-200 bg-white"><nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3" aria-label="Main navigation">
    <Link to={routes.home} className="text-lg font-bold text-indigo-700">Ink &amp; Insight</Link>
    <div className="flex items-center gap-1">
      <NavLink to={routes.home} className={linkClass}>Home</NavLink>
      {user && <NavLink to={routes.dashboard} className={linkClass}>Dashboard</NavLink>}
      {user?.role === 'admin' && <NavLink to={routes.admin} className={linkClass}>Admin</NavLink>}
      {user ? <span className="ml-2 flex items-center gap-2 rounded bg-slate-100 px-3 py-1 text-sm"><Avatar role={user.role} /><span>{user.username}</span></span> : <NavLink to={routes.login} className={linkClass}>Log in</NavLink>}
    </div>
  </nav></header>;
}
