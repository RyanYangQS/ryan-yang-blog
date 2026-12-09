import { describe, it, expect, beforeEach, vi } from 'vitest';
import { commentService, likeService, postService } from '../lib/supabaseService';

// Mock Supabase
vi.mock('../lib/supabase.js', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(() => ({
          limit: vi.fn(() => Promise.resolve({ data: [], error: null })),
          single: vi.fn(() => Promise.resolve({ data: null, error: null })),
          eq: vi.fn(() => ({
            single: vi.fn(() => Promise.resolve({ data: null, error: null })),
            order: vi.fn(() => Promise.resolve({ data: [], error: null })),
          })),
        })),
      })),
      insert: vi.fn(() => ({
        select: vi.fn(() => ({
          single: vi.fn(() => Promise.resolve({ data: { id: '1' }, error: null })),
        })),
      })),
      update: vi.fn(() => ({
        eq: vi.fn(() => ({
          select: vi.fn(() => ({
            single: vi.fn(() => Promise.resolve({ data: { id: '1' }, error: null })),
          })),
        })),
      })),
      delete: vi.fn(() => ({
        eq: vi.fn(() => Promise.resolve({ error: null })),
      })),
    })),
  },
  isSupabaseAvailable: vi.fn(() => true),
}));

describe('postService', () => {
  it('getAllPosts should return an array', async () => {
    const posts = await postService.getAllPosts();
    expect(Array.isArray(posts)).toBe(true);
  });

  it('getFeaturedPosts should return an array', async () => {
    const posts = await postService.getFeaturedPosts();
    expect(Array.isArray(posts)).toBe(true);
  });

  it('getPostBySlug should return null for missing post', async () => {
    const post = await postService.getPostBySlug('missing');
    expect(post).toBeNull();
  });
});

describe('commentService', () => {
  it('getCommentsByPostId should return an array', async () => {
    const comments = await commentService.getCommentsByPostId('test-post');
    expect(Array.isArray(comments)).toBe(true);
  });
});

describe('likeService', () => {
  it('getPostLikes should return a number', async () => {
    const likes = await likeService.getPostLikes('test-post');
    expect(typeof likes).toBe('number');
  });

  it('isPostLikedByUser should return a boolean', async () => {
    const liked = await likeService.isPostLikedByUser('test-post', 'user-1');
    expect(typeof liked).toBe('boolean');
  });
});
