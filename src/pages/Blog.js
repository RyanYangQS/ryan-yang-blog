import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, ChevronDown, Clock, Filter, Search, Tag } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts, getExcerpt, formatDate } from '../utils/blogUtils';
import SEO from '../components/SEO';

const calculateReadTime = (content) => {
  const chineseCharCount = (content.match(/[一-龥]/g) || []).length;
  const englishWordCount = content.replace(/[一-龥]/g, '').split(/\s+/).filter(w => w).length;
  const totalWords = chineseCharCount + englishWordCount;
  const readTimeMinutes = Math.max(1, Math.ceil(totalWords / 300));
  return readTimeMinutes;
};

const getArchiveMonth = ({ frontmatter }) => {
  const match = String(frontmatter.archiveMonth || frontmatter.date).match(/^(\d{4})-(\d{1,2})/);
  return match ? `${match[1]}-${match[2].padStart(2, '0')}` : '';
};

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 获取所有博客文章
  useEffect(() => {
    const loadPosts = async () => {
      try {
        const allPosts = await getAllPosts();
        setPosts(allPosts);
        setFilteredPosts(allPosts);
      } catch (error) {
        console.error('Error loading posts:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  // 获取所有分类
  const getCategories = () => {
    const categories = new Set();
    posts.forEach(post => {
      if (post.frontmatter.tags) {
        post.frontmatter.tags.forEach(tag => categories.add(tag));
      }
    });

    return [
      { id: 'all', name: '全部', count: posts.length },
      ...Array.from(categories).map(category => ({
        id: category,
        name: category,
        count: posts.filter(p => p.frontmatter.tags && p.frontmatter.tags.includes(category)).length
      }))
    ];
  };

  const categories = getCategories();
  const months = [...new Set(posts.map(getArchiveMonth).filter(Boolean))].sort().reverse();

  useEffect(() => {
    let filtered = posts;

    // 搜索过滤
    if (searchTerm.trim()) {
      filtered = filtered.filter(post => 
        post.frontmatter.title.toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        (post.frontmatter.excerpt || '').toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        (post.frontmatter.tags && post.frontmatter.tags.some(tag => 
          tag.toLowerCase().includes(searchTerm.trim().toLowerCase())
        ))
      );
    }

    if (selectedMonth !== 'all') {
      filtered = filtered.filter(post => getArchiveMonth(post) === selectedMonth);
    }

    // 分类过滤
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => 
        post.frontmatter.tags && post.frontmatter.tags.includes(selectedCategory)
      );
    }

    setFilteredPosts(filtered);
  }, [posts, searchTerm, selectedCategory, selectedMonth]);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-400">加载博客文章...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <SEO
        title="技术博客"
        description="记录全栈开发、AI辅助研发与企业应用实践"
        keywords="技术博客, 全栈开发, Python, FastAPI, AI, Agent, React, TypeScript"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            技术博客
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            记录全栈开发、AI辅助研发与企业应用实践
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                aria-label="搜索文章"
                placeholder="搜索文章..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>

            <select
              aria-label="按月份筛选"
              value={selectedMonth}
              onChange={event => setSelectedMonth(event.target.value)}
              className="px-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white focus:border-primary-500"
            >
              <option value="all">全部月份</option>
              {months.map(month => <option key={month} value={month}>{month.replace('-', '年')}月</option>)}
            </select>

            {/* Category Filter */}
            <div className="relative">
              <button
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
                className="flex items-center space-x-2 px-4 py-3 bg-dark-700 border border-gray-600 rounded-lg text-white hover:border-primary-500 transition-colors"
              >
                <Filter className="w-5 h-5" />
                <span>{selectedCategory === 'all' ? '全部分类' : selectedCategory}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 mt-2 w-56 max-h-80 overflow-y-auto bg-dark-800 border border-gray-600 rounded-lg shadow-lg z-10"
                  >
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => {
                          setSelectedCategory(category.id);
                          setShowFilters(false);
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-dark-700 transition-colors ${
                          selectedCategory === category.id ? 'text-primary-400 bg-dark-700' : 'text-gray-300'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span>{category.name}</span>
                          <span className="text-sm text-gray-500">({category.count})</span>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <p className="text-gray-400" aria-live="polite">
            找到 {filteredPosts.length} 篇文章
          </p>
          {(searchTerm || selectedCategory !== 'all' || selectedMonth !== 'all') && (
            <button className="mt-2 text-sm text-primary-400 hover:text-primary-300" onClick={() => {
              setSearchTerm(''); setSelectedCategory('all'); setSelectedMonth('all');
            }}>清除筛选</button>
          )}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, delay: Math.min(index, 5) * 0.04 }}
                className="glass-effect rounded-2xl overflow-hidden flex flex-col h-full border border-gray-600 hover:border-primary-500 transition-colors duration-300"
              >
                {/* Cover Image */}
                <Link to={`/blog/${post.slug}`} aria-label={`阅读：${post.frontmatter.title}`} className="relative aspect-[2/1] overflow-hidden block shrink-0">
                  <img
                    src={post.frontmatter.coverImage || '/covers/web.svg'}
                    alt={post.frontmatter.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // 使用本地封面，且只回退一次，避免网络失败后反复请求。
                      if (!e.currentTarget.src.endsWith('/covers/web.svg')) e.currentTarget.src = '/covers/web.svg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  {post.frontmatter.backfilled && <span className="absolute top-3 right-3 rounded-full bg-dark-900/80 px-3 py-1 text-xs text-gray-200">补录</span>}
                </Link>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Tags */}
                  {post.frontmatter.tags && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.frontmatter.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-500/20 text-primary-400"
                        >
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="text-xl leading-7 font-bold text-white mb-3 min-h-[5.25rem] line-clamp-3">
                    <Link to={`/blog/${post.slug}`} title={post.frontmatter.title} className="hover:text-primary-400 transition-colors">{post.frontmatter.title}</Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-300 text-sm leading-6 mb-5 line-clamp-3">
                    {post.frontmatter.excerpt || getExcerpt(post.content)}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-2 items-center justify-between text-xs text-gray-400 mb-4 mt-auto pt-2">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.frontmatter.backfilled ? `${getArchiveMonth(post).replace('-', '年')}月归档` : formatDate(post.frontmatter.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{calculateReadTime(post.content)}分钟</span>
                    </div>
                  </div>

                  {/* Read More */}
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    <span>阅读全文</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 text-lg">没有找到相关文章</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedMonth('all');
              }}
              className="mt-4 text-primary-400 hover:text-primary-300 transition-colors"
            >
              清除筛选条件
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Blog;
