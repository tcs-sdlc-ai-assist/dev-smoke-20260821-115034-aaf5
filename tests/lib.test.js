import { describe, expect, it, vi } from 'vitest';
import { readJson } from '../src/lib/storage.js';
import { getSession, isAdmin } from '../src/lib/session.js';
import { getLatestPostsPreview, getPosts } from '../src/lib/blogData.js';

describe('safe local data adapters', () => {
  it('returns a fallback when localStorage contains corrupt JSON', () => {
    const storage = { getItem: () => '{broken' };
    expect(readJson('posts', [], storage)).toEqual([]);
  });

  it('treats a malformed session as logged out', () => {
    const storage = { getItem: () => JSON.stringify({ username: 'Sam', role: 'owner' }) };
    expect(getSession(storage)).toBeNull();
  });

  it('normalizes valid sessions and detects administrators', () => {
    const storage = { getItem: () => JSON.stringify({ username: 'Ada', role: 'admin' }) };
    const session = getSession(storage);
    expect(session).toMatchObject({ username: 'Ada', role: 'admin', avatar: '👑' });
    expect(isAdmin(session)).toBe(true);
  });

  it('filters non-array posts and selects newest posts without mutation', () => {
    const original = [{ id: 'old', title: 'Old', createdAt: '2024-01-01' }, { id: 'new', title: 'New', createdAt: '2025-01-01' }];
    expect(getLatestPostsPreview(original, 1)).toEqual([original[1]]);
    expect(original[0].id).toBe('old');
    expect(getPosts({ getItem: () => '{}' })).toEqual([]);
  });

  it('recovers when storage access itself throws', () => {
    const getItem = vi.fn(() => { throw new Error('denied'); });
    expect(readJson('session', null, { getItem })).toBeNull();
  });
});
