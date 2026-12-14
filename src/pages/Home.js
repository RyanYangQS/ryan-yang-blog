import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeaturedPosts from '../components/FeaturedPosts';
import HeroSection from '../components/HeroSection';
import SkillsOverview from '../components/SkillsOverview';
import StatsSection from '../components/StatsSection';
import ProjectShowcase from '../components/ProjectShowcase';
import SEO from '../components/SEO';
import { heroSlides, profile } from '../data/portfolio';
const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length), 7000);
    return () => clearInterval(interval);
  }, []);
  return <main className="min-h-screen">
    <SEO title="全栈开发与AI实践" description={profile.summary} keywords="杨青松,全栈开发,Python,FastAPI,Node.js,React,Vue,AI,Agent,StockLab" jsonLd={{ '@context': 'https://schema.org', '@type': 'Person', name: profile.name, alternateName: profile.englishName, url: profile.blog, jobTitle: profile.title, description: profile.summary }} />
    <HeroSection slides={heroSlides} currentSlide={currentSlide} setCurrentSlide={setCurrentSlide} />
    <section className="py-16 md:py-20 px-4"><div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-9"><div><h2 className="text-3xl md:text-4xl font-bold text-white mb-3">代表项目</h2><p className="text-gray-300 leading-relaxed">从企业业务系统到个人全栈产品，展示具体的研发与交付实践。</p></div><a href={profile.stock} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2 shrink-0">打开 StockLab <ExternalLink className="w-4 h-4" /></a></div>
      <ProjectShowcase limit={3} /><Link to="/resume#projects" className="inline-flex items-center gap-2 text-primary-300 hover:text-white mt-7">查看全部项目经历 <ArrowRight className="w-4 h-4" /></Link>
    </div></section>
    <section className="py-16 md:py-20 px-4 bg-dark-800/40"><div className="max-w-7xl mx-auto"><h2 className="text-3xl md:text-4xl font-bold text-white mb-3">全栈技术与工程实践</h2><p className="text-gray-300 leading-relaxed mb-9">Web应用、服务端与数据、AI辅助研发、部署维护与团队协作。</p><SkillsOverview /><Link to="/skills#resources" className="inline-flex items-center gap-2 text-primary-300 hover:text-white mt-7">浏览开发资源导航 <ArrowRight className="w-4 h-4" /></Link></div></section>
    <section className="py-16 md:py-20 px-4"><div className="max-w-7xl mx-auto"><h2 className="text-3xl md:text-4xl font-bold text-white mb-3">技术与项目记录</h2><p className="text-gray-300 leading-relaxed mb-9">记录全栈应用、数据处理、AI辅助研发和Web工程实践。</p><FeaturedPosts /></div></section>
    <StatsSection />
    <section className="py-16 md:py-20 px-4"><div className="max-w-4xl mx-auto glass-effect rounded-2xl p-7 md:p-12"><h2 className="text-3xl font-bold text-white mb-4">聊聊你的业务和研发需求</h2><p className="text-gray-300 leading-8 mb-7">关注企业应用、全栈开发与AI应用方向的机会。考虑杭州、上海，可随时到岗，也欢迎交流项目与技术实践。</p><div className="flex flex-col sm:flex-row gap-4"><Link to="/resume" className="btn-primary inline-flex items-center justify-center gap-2">查看最新简历 <ArrowRight className="w-4 h-4" /></Link><a href={`mailto:${profile.email}`} className="btn-secondary text-center">邮件联系</a></div></div></section>
  </main>;
};
export default Home;
