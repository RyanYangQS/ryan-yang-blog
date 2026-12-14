import React from 'react';
import { capabilities } from '../data/portfolio';
const StatsSection = () => <section className="py-16 px-4 bg-dark-800/40"><div className="max-w-7xl mx-auto">
  <h2 className="text-3xl font-bold text-white mb-8">研发与交付积累</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{capabilities.map((item) => <div key={item.label} className="border-l-2 border-primary-500 pl-5 py-2"><p className="text-2xl font-bold text-primary-300 mb-2">{item.number}</p><h3 className="text-white font-medium mb-2">{item.label}</h3><p className="text-sm text-gray-400 leading-relaxed">{item.description}</p></div>)}</div>
</div></section>;
export default StatsSection;
