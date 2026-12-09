import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getAllPosts, getPostBySlug, getExcerpt, formatDate } from '../utils/blogUtils';

describe('blogUtils', () => {
  describe('formatDate', () => {
    it('should format a valid ISO date string', () => {
      const result = formatDate('2024-01-15T00:00:00.000Z');
      expect(result).toContain('2024');
      expect(result).not.toBe('无效日期');
    });

    it('should return "无效日期" for null input', () => {
      expect(formatDate(null)).toBe('无效日期');
    });

    it('should return "无效日期" for undefined input', () => {
      expect(formatDate(undefined)).toBe('无效日期');
    });

    it('should return "无效日期" for invalid date string', () => {
      expect(formatDate('not-a-date')).toBe('无效日期');
    });
  });

  describe('getExcerpt', () => {
    it('should return truncated text with ellipsis', () => {
      const longText = 'a'.repeat(200);
      const result = getExcerpt(longText, 100);
      expect(result.length).toBeLessThanOrEqual(103); // 100 + '...'
      expect(result).toContain('...');
    });

    it('should return full text if shorter than maxLength', () => {
      const shortText = 'Hello world';
      expect(getExcerpt(shortText)).toBe(shortText);
    });

    it('should strip markdown syntax', () => {
      const markdown = '# Title\n**bold** `code`';
      const result = getExcerpt(markdown);
      expect(result).not.toContain('#');
      expect(result).not.toContain('**');
      expect(result).not.toContain('`');
    });
  });

  describe('getAllPosts', () => {
    it('should return an array of posts', async () => {
      const posts = await getAllPosts();
      expect(Array.isArray(posts)).toBe(true);
    });

    it('each post should have slug, frontmatter, and content', async () => {
      const posts = await getAllPosts();
      if (posts.length > 0) {
        const post = posts[0];
        expect(post).toHaveProperty('slug');
        expect(post).toHaveProperty('frontmatter');
        expect(post).toHaveProperty('content');
        expect(post.frontmatter).toHaveProperty('title');
      }
    });
  });

  describe('getPostBySlug', () => {
    it('should return null for non-existent slug', async () => {
      const post = await getPostBySlug('non-existent-slug-12345');
      expect(post).toBeNull();
    });
  });
});
