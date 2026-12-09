import { motion } from 'framer-motion';
import { Code, Edit, FileText, Lock, Plus, Save, Trash2, User, LogIn } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { postService } from '../lib/supabaseService';
import AuthModal from '../components/AuthModal';
import SEO from '../components/SEO';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('blog');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [newPost, setNewPost] = useState({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    tags: '',
    featured: false
  });

  // 检查用户登录状态
  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      const userData = JSON.parse(user);
      setCurrentUser(userData);
      setIsAuthenticated(true);
      loadPosts();
    }
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const posts = await postService.getAllPosts();
      setBlogPosts(posts);
    } catch (error) {
      console.error('加载文章失败:', error);
      setBlogPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setShowAuthModal(false);
    loadPosts();
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setIsAuthenticated(false);
    window.dispatchEvent(new Event('storage'));
  };

  const handleCreatePost = async () => {
    if (!newPost.title || !newPost.slug || !newPost.content) {
      alert('请填写标题、Slug 和内容');
      return;
    }

    try {
      const post = {
        title: newPost.title,
        slug: newPost.slug,
        content: newPost.content,
        excerpt: newPost.excerpt,
        tags: newPost.tags ? newPost.tags.split(',').map(t => t.trim()) : [],
        featured: newPost.featured
      };

      await postService.createPost(post);
      alert('文章创建成功！');
      setNewPost({ title: '', slug: '', content: '', excerpt: '', tags: '', featured: false });
      loadPosts();
    } catch (error) {
      console.error('创建文章失败:', error);
      alert('创建失败: ' + error.message);
    }
  };

  const handleTogglePublish = async (post) => {
    try {
      await postService.updatePost(post.id, { featured: !post.featured });
      loadPosts();
    } catch (error) {
      console.error('更新失败:', error);
      alert('更新失败: ' + error.message);
    }
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm('确定要删除这篇文章吗？')) return;

    try {
      await postService.deletePost(id);
      loadPosts();
    } catch (error) {
      console.error('删除失败:', error);
      alert('删除失败: ' + error.message);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-20 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
        <SEO title="管理后台" description="博客内容管理" />
        <div className="max-w-md mx-auto mt-20 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-2xl p-8"
          >
            <div className="text-center mb-8">
              <Lock className="w-16 h-16 text-primary-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">管理员登录</h2>
              <p className="text-gray-400">请先登录您的管理员账户</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAuthModal(true)}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <LogIn className="w-5 h-5" />
              <span>登录</span>
            </motion.button>
          </motion.div>
        </div>

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      <SEO title="管理后台" description="博客内容管理" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-12"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              管理后台
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl">
              管理博客文章和内容
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-dark-700 hover:bg-dark-600 text-gray-300 rounded-lg transition-colors"
          >
            退出
          </button>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-dark-800 rounded-lg p-1 flex flex-row">
            {[
              { id: 'blog', label: '博客管理', icon: FileText },
              { id: 'create', label: '新建文章', icon: Plus }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 mx-1 ${
                    activeTab === tab.id
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-dark-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-effect rounded-2xl p-8"
        >
          {activeTab === 'blog' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-white">博客文章管理</h3>
                <button
                  onClick={loadPosts}
                  className="text-primary-400 hover:text-primary-300 transition-colors text-sm"
                >
                  刷新列表
                </button>
              </div>

              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto mb-4"></div>
                  <p className="text-gray-400">加载中...</p>
                </div>
              ) : blogPosts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-400 mb-4">暂无文章</p>
                  <button
                    onClick={() => setActiveTab('create')}
                    className="text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    创建第一篇文章
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {blogPosts.map((post) => (
                    <motion.div
                      key={post.id}
                      whileHover={{ scale: 1.01 }}
                      className="bg-dark-700 rounded-lg p-4 border border-dark-600"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-white mb-2">{post.title}</h4>
                          <p className="text-gray-400 text-sm mb-2 line-clamp-2">{post.excerpt || post.content?.substring(0, 100)}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{post.slug}</span>
                            <span>{post.published_at ? new Date(post.published_at).toLocaleDateString('zh-CN') : ''}</span>
                            <span className={`px-2 py-1 rounded ${post.featured ? 'bg-green-600 text-white' : 'bg-dark-600 text-gray-300'}`}>
                              {post.featured ? '精选' : '普通'}
                            </span>
                          </div>
                          {post.tags && post.tags.length > 0 && (
                            <div className="flex gap-2 mt-2">
                              {post.tags.map((tag, i) => (
                                <span key={i} className="px-2 py-0.5 bg-primary-500/20 text-primary-400 text-xs rounded">{tag}</span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleTogglePublish(post)}
                            className="p-2 text-green-400 hover:text-green-300"
                            title={post.featured ? '取消精选' : '设为精选'}
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDeletePost(post.id)}
                            className="p-2 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'create' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">新建文章</h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">标题</label>
                    <input
                      type="text"
                      value={newPost.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setNewPost(prev => ({
                          ...prev,
                          title,
                          slug: title.toLowerCase().replace(/[^a-z0-9一-龥]+/g, '-').replace(/^-|-$/g, '')
                        }));
                      }}
                      placeholder="文章标题"
                      className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Slug</label>
                    <input
                      type="text"
                      value={newPost.slug}
                      onChange={(e) => setNewPost(prev => ({ ...prev, slug: e.target.value }))}
                      placeholder="article-url-slug"
                      className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">摘要</label>
                    <textarea
                      value={newPost.excerpt}
                      onChange={(e) => setNewPost(prev => ({ ...prev, excerpt: e.target.value }))}
                      placeholder="文章摘要..."
                      rows={3}
                      className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">标签 (逗号分隔)</label>
                    <input
                      type="text"
                      value={newPost.tags}
                      onChange={(e) => setNewPost(prev => ({ ...prev, tags: e.target.value }))}
                      placeholder="React, JavaScript, 前端"
                      className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={newPost.featured}
                      onChange={(e) => setNewPost(prev => ({ ...prev, featured: e.target.checked }))}
                      className="w-4 h-4 rounded border-dark-600 bg-dark-700 text-primary-600 focus:ring-primary-500"
                    />
                    <label htmlFor="featured" className="text-sm text-gray-300">设为精选文章</label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">内容 (Markdown)</label>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="使用 Markdown 格式编写文章内容..."
                    rows={20}
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:border-primary-500 focus:outline-none resize-none font-mono text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCreatePost}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>发布文章</span>
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
