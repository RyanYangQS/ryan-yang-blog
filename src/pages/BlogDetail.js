import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Check, Clock, Copy, Heart, MessageCircle, Share2, Tag, LogIn, ThumbsUp } from 'lucide-react';
import React, { useEffect, useState, useCallback, Suspense } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link, useParams } from 'react-router-dom';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { getPostBySlug, formatDate } from '../utils/blogUtils';
import AuthModal from '../components/AuthModal';
import { commentService, likeService } from '../lib/supabaseService';
import SEO from '../components/SEO';

const calculateReadTime = (content) => {
  const chineseCharCount = (content.match(/[一-龥]/g) || []).length;
  const englishWordCount = content.replace(/[一-龥]/g, '').split(/\s+/).filter(w => w).length;
  const totalWords = chineseCharCount + englishWordCount;
  const readTimeMinutes = Math.max(1, Math.ceil(totalWords / 300));
  return `${readTimeMinutes}分钟`;
};

const BlogDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [commentsLoading, setCommentsLoading] = useState(true);

  // 检查用户登录状态
  useEffect(() => {
    const checkAuthStatus = () => {
      const user = localStorage.getItem('currentUser');
      if (user) {
        setCurrentUser(JSON.parse(user));
      }
    };

    checkAuthStatus();
    window.addEventListener('storage', checkAuthStatus);
    return () => window.removeEventListener('storage', checkAuthStatus);
  }, []);

  // 加载评论
  const loadComments = useCallback(async (postSlug) => {
    try {
      setCommentsLoading(true);
      const fetchedComments = await commentService.getCommentsByPostId(postSlug);
      setComments(fetchedComments || []);
    } catch (error) {
      console.error('Error loading comments:', error);
      setComments([]);
    } finally {
      setCommentsLoading(false);
    }
  }, []);

  // 加载点赞数据
  const loadLikes = useCallback(async (postSlug) => {
    try {
      const count = await likeService.getPostLikes(postSlug);
      setLikesCount(count);

      const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
      if (user) {
        const isLiked = await likeService.isPostLikedByUser(postSlug, user.id);
        setLiked(isLiked);
      }
    } catch (error) {
      console.error('Error loading likes:', error);
    }
  }, []);

  // 获取博客文章
  useEffect(() => {
    const loadPost = async () => {
      try {
        const postData = await getPostBySlug(slug);
        if (postData) {
          setPost(postData);
          loadComments(slug).catch(err => console.error('评论加载失败:', err));
          loadLikes(slug).catch(err => console.error('点赞加载失败:', err));
        } else {
          console.error('Post not found:', slug);
        }
      } catch (error) {
        console.error('Error loading post:', error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadPost();
    }
  }, [slug, loadComments, loadLikes]);

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleLike = async () => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }

    try {
      if (liked) {
        await likeService.unlikePost(slug, currentUser.id);
        setLiked(false);
        setLikesCount(prev => Math.max(0, prev - 1));
      } else {
        await likeService.likePost(slug, currentUser.id);
        setLiked(true);
        setLikesCount(prev => prev + 1);
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      // 如果 Supabase 不可用，使用本地状态
      setLiked(!liked);
      setLikesCount(prev => liked ? prev - 1 : prev + 1);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }

    if (!comment.trim()) return;

    setSubmitting(true);
    const commentData = {
      post_id: slug,
      author: currentUser.name || currentUser.nickname || currentUser.email || '匿名用户',
      content: comment.trim(),
      user_id: currentUser.id || currentUser.email
    };

    try {
      await commentService.createComment(commentData);
      await loadComments(slug);
      setComment('');
    } catch (error) {
      console.error('Error submitting comment:', error);
      setComments(prev => [...prev, {
        id: Date.now().toString(),
        ...commentData,
        created_at: new Date().toISOString()
      }]);
      setComment('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setShowAuthModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-400">加载文章...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">文章未找到</h1>
          <p className="text-gray-400 mb-6">抱歉，您访问的文章不存在。</p>
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回博客列表</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={post?.frontmatter?.title}
        description={post?.frontmatter?.excerpt || '阅读技术文章'}
        keywords={post?.frontmatter?.tags?.join(', ')}
        ogType="article"
        ogImage={post?.frontmatter?.coverImage}
        articlePublishedTime={post.frontmatter.publishedAt || post.frontmatter.date}
        articleModifiedTime={post.frontmatter.updated}
      />
      <div className="min-h-screen pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link
              to="/blog"
              className="inline-flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回博客列表</span>
            </Link>
          </motion.div>

          {/* Article Header */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-effect rounded-2xl p-5 md:p-8 mb-8 min-w-0"
          >
            {/* Cover Image */}
            {post.frontmatter.coverImage && (
              <div className="relative aspect-[2/1] rounded-xl overflow-hidden mb-8">
                <img
                  src={post.frontmatter.coverImage}
                  alt={post.frontmatter.title}
                  onError={event => { if (!event.currentTarget.src.endsWith('/covers/web.svg')) event.currentTarget.src = '/covers/web.svg'; }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {post.frontmatter.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.frontmatter.publishedAt || post.frontmatter.date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{calculateReadTime(post.content)}</span>
              </div>
              {post.frontmatter.author && (
                <div className="flex items-center space-x-2">
                  <span>作者: {post.frontmatter.author}</span>
                </div>
              )}
            </div>

            {post.frontmatter.backfilled && (
              <p className="text-sm text-gray-400 mb-6 leading-6">
                归档月份：{post.frontmatter.archiveMonth} · 补录整理：{formatDate(post.frontmatter.publishedAt)}
              </p>
            )}

            {/* Tags */}
            {post.frontmatter.tags && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.frontmatter.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-500/20 text-primary-400"
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Excerpt */}
            {post.frontmatter.excerpt && (
              <div className="mb-8 p-4 bg-dark-700 rounded-lg border-l-4 border-primary-500">
                <p className="text-gray-300 italic">{post.frontmatter.excerpt}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLike}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  liked
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600 border border-gray-600'
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                <span>{liked ? '已喜欢' : '喜欢'}</span>
                <span className="text-sm">({likesCount})</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: post.frontmatter.title,
                      text: post.frontmatter.excerpt,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-dark-700 text-gray-300 hover:bg-dark-600 border border-gray-600 rounded-lg transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>分享</span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Article Content */}
            <div className="prose prose-invert prose-lg max-w-none min-w-0 break-words">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  pre: ({ children }) => <div className="my-5 overflow-x-auto">{children}</div>,
                  code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    const code = String(children).replace(/\n$/, '');

                    if (!inline && match) {
                      return (
                        <div className="relative min-w-0">
                          <button
                            aria-label="复制代码"
                            onClick={() => handleCopyCode(code)}
                            className="absolute top-2 right-2 p-2 bg-dark-800 text-gray-400 hover:text-white rounded transition-colors z-10"
                          >
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                          <Suspense fallback={<pre className="bg-dark-800 rounded-lg p-4 overflow-x-auto"><code>{code}</code></pre>}>
                            <SyntaxHighlighter
                              style={tomorrow}
                              language={match[1]}
                              PreTag="div"
                              className="rounded-lg"
                              {...props}
                            >
                              {code}
                            </SyntaxHighlighter>
                          </Suspense>
                        </div>
                      );
                    }

                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                  h1: ({ children }) => (
                    <h1 className="text-3xl font-bold text-white mb-6 mt-8">{children}</h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-2xl font-bold text-white mb-4 mt-6">{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-xl font-bold text-white mb-3 mt-5">{children}</h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-gray-300 leading-8 mb-5">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc list-inside text-gray-300 mb-4 space-y-2">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal list-inside text-gray-300 mb-4 space-y-2">{children}</ol>
                  ),
                  li: ({ children }) => (
                    <li className="text-gray-300">{children}</li>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-primary-500 pl-4 italic text-gray-300 mb-4">
                      {children}
                    </blockquote>
                  ),
                  a: ({ href, children }) => (
                    <a
                      href={href}
                      className="text-primary-400 hover:text-primary-300 underline transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {children}
                    </a>
                  ),
                  table: ({ children }) => (
                    <div className="overflow-x-auto my-6">
                      <table className="min-w-full border border-gray-600 rounded-lg overflow-hidden">
                        {children}
                      </table>
                    </div>
                  ),
                  thead: ({ children }) => (
                    <thead className="bg-dark-700">{children}</thead>
                  ),
                  tbody: ({ children }) => (
                    <tbody className="divide-y divide-gray-600">{children}</tbody>
                  ),
                  tr: ({ children }) => (
                    <tr className="hover:bg-dark-700/50 transition-colors">{children}</tr>
                  ),
                  th: ({ children }) => (
                    <th className="px-4 py-3 text-left text-sm font-semibold text-primary-400 border-b border-gray-600">{children}</th>
                  ),
                  td: ({ children }) => (
                    <td className="px-4 py-3 text-sm text-gray-300">{children}</td>
                  ),
                }}
              >
                {post.content.replace(/^\s*#\s+[^\n]+\r?\n/, '')}
              </ReactMarkdown>
            </div>
          </motion.article>

          {/* Comments Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-effect rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
              <MessageCircle className="w-6 h-6" />
              <span>评论 ({comments.length})</span>
            </h3>

            {/* Comment Form */}
            {currentUser ? (
              <form onSubmit={handleComment} className="mb-8">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="写下你的评论..."
                  className="w-full p-4 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                  rows="4"
                />
                <div className="flex justify-end mt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-600 flex items-center space-x-2"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>发布中...</span>
                      </>
                    ) : (
                      <>
                        <ThumbsUp className="w-4 h-4" />
                        <span>发表评论</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            ) : (
              <div className="mb-8 p-6 bg-dark-700 rounded-lg border border-gray-600">
                <div className="flex items-center space-x-3 mb-4">
                  <LogIn className="w-6 h-6 text-primary-400" />
                  <h4 className="text-lg font-semibold text-white">需要登录才能评论</h4>
                </div>
                <p className="text-gray-300 mb-4">
                  请先登录您的账户，然后就可以发表评论了。
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAuthModal(true)}
                  className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  立即登录
                </motion.button>
              </div>
            )}

            {/* Comments List */}
            <div className="space-y-6">
              {commentsLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
                  <p className="text-gray-400 mt-4">加载评论中...</p>
                </div>
              ) : comments.length === 0 ? (
                <p className="text-gray-400 text-center py-8">暂无评论，快来发表第一条评论吧！</p>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className="border-b border-gray-700 pb-6 last:border-b-0">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {(c.author || '?').charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-white font-medium">{c.author}</p>
                        <p className="text-gray-400 text-sm">{formatDate(c.created_at)}</p>
                      </div>
                    </div>
                    <p className="text-gray-300">{c.content}</p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* 认证模态框 */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
};

export default BlogDetail;
