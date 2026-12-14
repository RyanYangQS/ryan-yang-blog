import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllPosts, formatDate } from '../utils/blogUtils';

const calculateReadTime = (content) => {
  const chineseCharCount = (content.match(/[一-龥]/g) || []).length;
  const englishWordCount = content.replace(/[一-龥]/g, '').split(/\s+/).filter(w => w).length;
  const totalWords = chineseCharCount + englishWordCount;
  const readTimeMinutes = Math.max(1, Math.ceil(totalWords / 300));
  return `${readTimeMinutes}分钟`;
};

const FeaturedPosts = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedPosts = async () => {
      try {
        const allPosts = await getAllPosts();
        const posts = allPosts.slice(0, 3).map((post) => ({
          id: post.slug,
          slug: post.slug,
          title: post.frontmatter.title,
          excerpt: post.frontmatter.excerpt || '文章摘要加载中...',
          category: post.frontmatter.tags?.[0] || '技术',
          readTime: calculateReadTime(post.content),
          publishDate: formatDate(post.frontmatter.date),
          image: post.frontmatter.coverImage || '/covers/web.svg',
          tags: post.frontmatter.tags || []
        }));

        setFeaturedPosts(posts);
      } catch (error) {
        console.error('加载精选文章失败:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedPosts();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((index) => (
          <div key={index} className="bg-gradient-to-br from-dark-800 to-dark-700 rounded-2xl overflow-hidden border border-dark-600 animate-pulse">
            <div className="h-48 bg-dark-600"></div>
            <div className="p-6">
              <div className="h-4 bg-dark-600 rounded mb-4"></div>
              <div className="h-6 bg-dark-600 rounded mb-2"></div>
              <div className="h-4 bg-dark-600 rounded mb-2"></div>
              <div className="h-4 bg-dark-600 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featuredPosts.map((post, index) => (
        <motion.article
          key={post.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          whileHover={{ y: -10 }}
          className="group"
        >
          <Link to={`/blog/${post.slug}`} className="block h-full">
            <div className="glass-effect rounded-2xl overflow-hidden h-full flex flex-col border border-dark-600 hover:border-primary-500 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/20">
              {/* Image */}
              <div className="relative aspect-[2/1] overflow-hidden shrink-0">
                <img
                  src={post.image}
                  onError={(event) => { if (!event.currentTarget.src.endsWith('/covers/web.svg')) event.currentTarget.src = '/covers/web.svg'; }}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.publishDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl leading-7 min-h-[5.25rem] line-clamp-3 font-bold text-white mb-3 group-hover:text-primary-400 transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-dark-600 text-gray-300 text-xs rounded-full hover:bg-primary-600 hover:text-white transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-primary-400 text-sm font-medium group-hover:text-primary-300 transition-colors duration-300">
                    阅读全文
                  </span>
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowRight className="w-4 h-4 text-primary-400" />
                  </motion.div>
                </div>
              </div>
            </div>
          </Link>
        </motion.article>
      ))}
    </div>
  );
};

export default FeaturedPosts;
