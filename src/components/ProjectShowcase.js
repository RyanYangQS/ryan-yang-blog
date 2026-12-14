import React from 'react';
import { ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolio';
const ProjectShowcase = ({ limit, detailed = false }) => (
  <div className={`grid grid-cols-1 ${detailed ? '' : 'lg:grid-cols-3'} gap-6`}>
    {(limit ? projects.slice(0, limit) : projects).map((project) => <article key={project.id} className="glass-effect rounded-2xl p-6 md:p-8 border border-dark-600 min-w-0">
      <div className="flex flex-col sm:flex-row sm:justify-between gap-3 mb-4"><h3 className="text-xl font-bold text-white leading-relaxed">{project.name}</h3>{detailed && <span className="text-sm text-gray-400 shrink-0 pt-1">{project.period}</span>}</div>
      <p className="text-primary-300 text-sm mb-3">{project.role}</p>
      <p className="text-gray-300 leading-relaxed mb-5">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-5">{project.technologies.map((tech) => <span key={tech} className="bg-dark-700 text-gray-200 text-xs rounded-md px-2 py-1.5">{tech}</span>)}</div>
      {detailed && <ul className="space-y-4 mb-6">{project.highlights.map((highlight) => <li key={highlight.label} className="text-gray-300 leading-7"><strong className="text-white">{highlight.label}：</strong>{highlight.text}</li>)}</ul>}
      {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-400 rounded p-1">访问 StockLab <ExternalLink className="w-4 h-4" /></a>}
    </article>)}
  </div>
);
export default ProjectShowcase;
