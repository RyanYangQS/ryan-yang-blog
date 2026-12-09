import { AnimatePresence } from 'framer-motion';
import React, { lazy, Suspense } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import PageTracker from './components/PageTracker';
import MusicPlayer from './components/MusicPlayer';
import ErrorBoundary from './components/ErrorBoundary';

// 路由级懒加载 - 首屏只加载必要组件
const Home = lazy(() => import('./pages/Home'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const Skills = lazy(() => import('./pages/Skills'));
const Resume = lazy(() => import('./pages/Resume'));
const Profile = lazy(() => import('./pages/Profile'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Admin = lazy(() => import('./pages/Admin'));

// 全屏加载组件
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
      <p className="text-gray-400">加载中...</p>
    </div>
  </div>
);

// Suspense 包装器 - 为每个路由提供独立的加载状态和错误边界
const SuspenseWrapper = ({ children }) => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  </ErrorBoundary>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
        <Navbar />
        <PageTracker />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<SuspenseWrapper><Home /></SuspenseWrapper>} />
            <Route path="/blog" element={<SuspenseWrapper><Blog /></SuspenseWrapper>} />
            <Route path="/blog/:slug" element={<SuspenseWrapper><BlogDetail /></SuspenseWrapper>} />
            <Route path="/skills" element={<SuspenseWrapper><Skills /></SuspenseWrapper>} />
            <Route path="/resume" element={<SuspenseWrapper><Resume /></SuspenseWrapper>} />
            <Route path="/profile" element={<SuspenseWrapper><Profile /></SuspenseWrapper>} />
            <Route path="/analytics" element={<SuspenseWrapper><Analytics /></SuspenseWrapper>} />
            <Route path="/admin" element={<SuspenseWrapper><Admin /></SuspenseWrapper>} />
          </Routes>
        </AnimatePresence>
        <Footer />
        <MusicPlayer />
      </div>
    </Router>
  );
}

export default App;