import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import AuthModal from '../components/AuthModal';
import SEO from '../components/SEO';
import ProjectShowcase from '../components/ProjectShowcase';
import useUserStore from '../store/useUserStore';
import { profile, experience, education, skillCategories } from '../data/portfolio';

const tabs = [{ id: 'experience', label: '工作经历' }, { id: 'projects', label: '项目经历' }, { id: 'education', label: '教育背景' }];
const Resume = () => {
  const { hash } = useLocation();
  const { user, setUser } = useUserStore();
  const [activeSection, setActiveSection] = useState('experience');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');
  useEffect(() => { const id = hash.slice(1); setActiveSection(tabs.some((tab) => tab.id === id) ? id : 'experience'); }, [hash]);
  const handleDownload = async () => {
    if (!user) { setShowAuthModal(true); return; }
    setDownloading(true); setDownloadError('');
    try {
      const response = await fetch(profile.resumePdf);
      if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) throw new Error('Resume unavailable');
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = url; link.download = '杨青松_全栈开发与AI应用.pdf';
      document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
    } catch {
      setDownloadError('简历暂时无法下载，请稍后重试或邮件联系。');
    } finally { setDownloading(false); }
  };
  return <main className="min-h-screen pt-24 pb-12 px-4">
    <SEO title="个人简历" description={profile.summary} keywords="杨青松,全栈开发,10年经验,Python,FastAPI,React,AI,Agent,简历" />
    <div className="max-w-6xl mx-auto">
      <header className="py-10"><h1 className="text-4xl md:text-5xl font-bold text-white mb-4">个人简历</h1><p className="text-xl text-gray-300 leading-8">全栈开发与AI应用方向，10年软件研发与项目交付经验。</p></header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <aside className="space-y-6 min-w-0">
          <section className="glass-effect rounded-2xl p-6 md:p-7">
            <h2 className="text-2xl font-bold text-white mb-2">{profile.name}</h2><p className="text-primary-300 mb-5">{profile.title}／AI应用方向</p>
            <div className="space-y-4 text-gray-300">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 break-all"><Mail className="w-5 h-5 shrink-0" />{profile.email}</a>
              <a href={`tel:${profile.phone}`} className="flex items-center gap-3"><Phone className="w-5 h-5 shrink-0" />{profile.phone}</a>
              <p className="flex items-center gap-3"><MapPin className="w-5 h-5 shrink-0" />{profile.targetCities}</p>
              <p>{profile.experience}工作经验，{profile.availability}</p>
            </div>
            <p className="text-gray-300 leading-7 mt-6 border-t border-dark-600 pt-5">{profile.summary}</p>
            <a href={profile.stock} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-300 mt-6">访问 StockLab 全栈作品 <ExternalLink className="w-4 h-4" /></a>
            <button onClick={handleDownload} disabled={downloading} className="btn-primary w-full flex items-center justify-center gap-2 mt-6 disabled:opacity-50"><Download className="w-5 h-5" />{downloading ? '正在下载…' : user ? '下载最新简历' : '登录后下载简历'}</button>
            {downloadError && <p role="alert" className="text-red-300 text-sm mt-3">{downloadError}</p>}
            <p className="text-gray-400 text-xs mt-3">更新于 {profile.updatedAt}</p>
          </section>
          <section className="glass-effect rounded-2xl p-6 md:p-7"><h2 className="text-xl font-bold text-white mb-6">技能专长</h2><div className="space-y-6">{skillCategories.map((group) => <div key={group.id}><h3 className="text-primary-300 font-medium mb-3">{group.title}</h3><div className="flex flex-wrap gap-2">{group.skills.map((skill) => <span key={skill} className="text-sm text-gray-200 bg-dark-700 rounded-lg px-2 py-1.5">{skill}</span>)}</div></div>)}</div></section>
        </aside>
        <section className="lg:col-span-2 min-w-0">
          <div role="tablist" aria-label="简历内容" className="flex flex-wrap gap-2 mb-7">{tabs.map((tab) => <button key={tab.id} role="tab" id={`resume-tab-${tab.id}`} aria-controls={`resume-panel-${tab.id}`} aria-selected={activeSection === tab.id} onClick={() => setActiveSection(tab.id)} className={`px-4 py-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-400 ${activeSection === tab.id ? 'bg-primary-600 text-white' : 'bg-dark-800 text-gray-300'}`}>{tab.label}</button>)}</div>
          <div role="tabpanel" id={`resume-panel-${activeSection}`} aria-labelledby={`resume-tab-${activeSection}`}>
            {activeSection === 'experience' && <div className="space-y-6">{experience.map((job) => <article key={job.id} className="glass-effect rounded-2xl p-6 md:p-8 border border-dark-600"><h2 className="text-xl font-bold text-white leading-relaxed mb-3">{job.company}</h2><div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-5"><h3 className="text-primary-300 font-medium">{job.position}</h3><p className="text-gray-400 text-sm">{job.period}</p></div><p className="text-gray-300 leading-8 mb-5">{job.description}</p><div className="flex flex-wrap gap-2">{job.technologies.map((tech) => <span key={tech} className="text-xs bg-dark-700 text-gray-200 px-2 py-1.5 rounded-md">{tech}</span>)}</div></article>)}</div>}
            {activeSection === 'projects' && <ProjectShowcase detailed />}
            {activeSection === 'education' && education.map((item) => <article key={item.school} className="glass-effect rounded-2xl p-7"><h2 className="text-xl font-bold text-white mb-4">{item.school}</h2><p className="text-primary-300 mb-3">{item.major}，{item.degree}</p><p className="text-gray-400">{item.period}</p></article>)}
          </div>
        </section>
      </div>
    </div>
    <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} onSuccess={(userData) => { setUser(userData); setShowAuthModal(false); }} />
  </main>;
};
export default Resume;
