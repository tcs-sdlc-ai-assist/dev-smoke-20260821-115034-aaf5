import { Navigate } from 'react-router-dom';
import { getSession, isAdmin } from '../lib/session.js';
import { routes } from '../lib/routes.js';

/** Restrict route content to authenticated administrator sessions.
 *
 * Args:
 *   children: Administrator-only route content.
 * Returns:
 *   Protected children or a login redirect.
 */
export default function RequireAdmin({ children }) { return isAdmin(getSession()) ? children : <Navigate to={routes.login} replace />; }
