
import React from 'react';
import { PORTFOLIO_ITEMS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-40 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6">Visual Narrative</h2>
            <p className="text-gray-500 tracking-[0.2em] uppercase text-xs font-bold">Selected Grading Projects 2023 — 2024</p>
          </div>
          <div className="flex space-x-8 text-[10px] tracking-[0.3em] uppercase text-gray-500 font-black">
            <button className="text-cyan-500 border-b border-cyan-500 pb-1">All Works</button>
            <button className="hover:text-white transition-colors">Narrative</button>
            <button className="hover:text-white transition-colors">Commercial</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <div key={item.id} className={`group relative cursor-pointer ${index % 2 !== 0 ? 'md:mt-24' : ''}`}>
              <div className="aspect-[4/5] overflow-hidden bg-neutral-900 rounded-sm shadow-2xl">
                <img 
                  src={item.afterUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                   <span className="px-6 py-3 border border-white text-[10px] font-bold tracking-[0.3em] uppercase text-white">View Details</span>
                </div>
              </div>

              <div className="mt-8 flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-serif font-bold mb-2 group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-500 text-[10px] font-bold tracking-[0.2em] uppercase">{item.category}</p>
                </div>
                <div className="text-[10px] font-mono text-gray-700">PROJECT_ID_{item.id.padStart(3, '0')}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
