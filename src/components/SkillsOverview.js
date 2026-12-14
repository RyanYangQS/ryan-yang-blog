import React from 'react';
import { Code, Database, Globe, Shield, Users, Zap } from 'lucide-react';
import { skillCategories } from '../data/portfolio';
const icons = { Code, Database, Globe, Shield, Users, Zap };
const SkillsOverview = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {skillCategories.map((category) => {
      const Icon = icons[category.icon];
      return <article key={category.id} className="glass-effect rounded-2xl p-6 md:p-8 border border-dark-600">
        <div className="flex items-center gap-3 mb-5"><div className={`p-3 bg-gradient-to-r ${category.color} rounded-xl`}><Icon className="w-6 h-6 text-white" /></div><h3 className="text-xl font-bold text-white">{category.title}</h3></div>
        <p className="text-gray-300 leading-relaxed mb-5">{category.description}</p>
        <div className="flex flex-wrap gap-2 mb-5">{category.skills.map((skill) => <span key={skill} className="px-3 py-1.5 bg-dark-700 text-gray-200 text-sm rounded-lg">{skill}</span>)}</div>
        <p className="text-sm text-primary-300 leading-relaxed border-t border-dark-600 pt-4">项目实践：{category.practice}</p>
      </article>;
    })}
  </div>
);
export default SkillsOverview;
