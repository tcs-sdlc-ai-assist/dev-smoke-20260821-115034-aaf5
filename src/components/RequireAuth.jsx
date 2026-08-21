import { Navigate, useLocation } from 'react-router-dom';
import { getSession } from '../lib/session.js';
import { routes } from '../lib/routes.js';

/** Redirect unauthenticated visitors to login while retaining their requested location.
 *
 * Args:
 *   children: Protected route content.
 * Returns:
 *   Protected children or a login redirect.
 */
export default function RequireAuth({ children }) {
  const location = useLocation();
  return getSession() ? children : <Navigate to={routes.login} replace state={{ from: location.pathname }} />;
}
