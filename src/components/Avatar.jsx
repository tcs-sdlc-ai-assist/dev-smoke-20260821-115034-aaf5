/** Render a role-specific emoji with an accessible label.
 *
 * Args:
 *   role: The normalized user role.
 * Returns:
 *   A labeled visual avatar.
 */
export default function Avatar({ role }) {
  const admin = role === 'admin';
  return <span className="inline-flex text-2xl" role="img" aria-label={admin ? 'Admin avatar' : 'User avatar'}>{admin ? '👑' : '📚'}</span>;
}
