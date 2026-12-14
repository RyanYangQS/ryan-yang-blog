import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SkillsOverview from '../components/SkillsOverview';
import ProjectShowcase from '../components/ProjectShowcase';
import FrontendNavigationNew from '../components/FrontendNavigationNew';
import SEO from '../components/SEO';
const tabs = [{ id: 'overview', label: '能力概览' }, { id: 'projects', label: '项目实践' }, { id: 'resources', label: '开发资源' }];
const Skills = () => {
  const { hash } = useLocation();
  const [activeTab, setActiveTab] = useState('overview');
  useEffect(() => { const id = hash.slice(1); setActiveTab(tabs.some((tab) => tab.id === id) ? id : 'overview'); }, [hash]);
  return <main className="min-h-screen pt-24 pb-12 px-4"><SEO title="全栈技能与项目实践" description="杨青松的Web、Python/FastAPI、Node.js、数据库、部署与AI辅助研发实践。" keywords="全栈技能,Python,FastAPI,SQLite,Node.js,AI,Agent,React,Vue" /><div className="max-w-7xl mx-auto">
    <header className="py-10"><h1 className="text-4xl md:text-5xl font-bold text-white mb-5">全栈技能与工程实践</h1><p className="text-lg text-gray-300 leading-8 max-w-3xl">以业务交付为主线，连接Web交互、服务接口、数据处理与部署维护。每一类能力都对应具体的项目实践。</p></header>
    <div role="tablist" aria-label="技能展示" className="flex flex-wrap gap-2 mb-10">{tabs.map((tab) => <button key={tab.id} id={`skills-tab-${tab.id}`} role="tab" aria-selected={activeTab === tab.id} aria-controls={`skills-panel-${tab.id}`} onClick={() => setActiveTab(tab.id)} className={`rounded-lg px-5 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-400 ${activeTab === tab.id ? 'bg-primary-600 text-white' : 'bg-dark-800 text-gray-300 hover:text-white'}`}>{tab.label}</button>)}</div>
    <div role="tabpanel" id={`skills-panel-${activeTab}`} aria-labelledby={`skills-tab-${activeTab}`}>{activeTab === 'overview' && <SkillsOverview />}{activeTab === 'projects' && <ProjectShowcase detailed />}{activeTab === 'resources' && <FrontendNavigationNew />}</div>
  </div></main>;
};
export default Skills;
