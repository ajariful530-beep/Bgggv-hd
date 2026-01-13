
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 rounded-sm rotate-45 transform"></div>
          <span className="text-xl font-bold tracking-[0.2em] uppercase font-serif">Tarikul Islam</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10 text-[10px] font-bold tracking-[0.3em] uppercase">
          <a href="#portfolio" className="hover:text-cyan-400 transition-colors">Portfolio</a>
          <a href="#ai-editor" className="text-cyan-500 hover:text-white transition-colors">AI Lab</a>
          <a href="#services" className="hover:text-cyan-400 transition-colors">Expertise</a>
          <a href="#contact" className="px-5 py-2 border border-white/10 hover:border-cyan-500 transition-all rounded-full">Contact</a>
        </div>

        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
