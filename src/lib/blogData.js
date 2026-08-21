import { readJson } from './storage.js';

/** Returns valid posts from localStorage, ignoring malformed values. */
export function getPosts(storage) {
  const posts = readJson('posts', [], storage);
  return Array.isArray(posts) ? posts.filter((post) => post && typeof post.id === 'string' && typeof post.title === 'string') : [];
}

/** Returns at most count posts ordered newest first without mutating the supplied array. */
export function getLatestPostsPreview(posts, count = 3) {
  if (!Array.isArray(posts)) return [];
  return posts.slice().sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, count);
}

/** Reads posts and derives the latest preview entries for presentation components. */
export function getLatestPosts(count = 3, storage) { return getLatestPostsPreview(getPosts(storage), count); }
