import { readJson } from './storage.js';

/** Returns a normalized user session or null when storage data is absent or invalid. */
export function getSession(storage) {
  const session = readJson('session', null, storage);
  if (!session || typeof session.username !== 'string' || !['admin', 'user'].includes(session.role)) return null;
  return { username: session.username, role: session.role, avatar: session.avatar || (session.role === 'admin' ? '👑' : '📚') };
}

/** Returns whether the supplied normalized session has administrator rights. */
export function isAdmin(session) { return session?.role === 'admin'; }
