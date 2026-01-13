
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#050505] pt-40 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          <div>
            <h2 className="text-6xl md:text-8xl font-serif font-bold mb-12 leading-tight">
              Ready for the <br />
              <span className="text-cyan-500">Master Grade?</span>
            </h2>
            <div className="space-y-8">
              <div className="group">
                <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-600 mb-2">Direct Channel</p>
                <a href="mailto:trikul852@gmail.com" className="text-2xl md:text-4xl font-light hover:text-cyan-400 transition-colors border-b border-white/5 group-hover:border-cyan-500 pb-2">
                  trikul852@gmail.com
                </a>
              </div>
              <div className="group">
                <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-600 mb-2">Voice & Data</p>
                <p className="text-2xl md:text-4xl font-light">+880 1872677259</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-12">
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-600 mb-6">Presence</h4>
                <ul className="space-y-4 text-sm font-medium tracking-widest uppercase">
                  <li><a href="#" className="hover:text-cyan-500 transition-colors">Vimeo Pro</a></li>
                  <li><a href="#" className="hover:text-cyan-500 transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-cyan-500 transition-colors">LinkedIn</a></li>
                  <li><a href="#" className="hover:text-cyan-500 transition-colors">Behance</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-600 mb-6">Studio Base</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Nilphamari, Bangladesh<br />
                  Available Worldwide for <br /> Remote Collaboration
                </p>
              </div>
            </div>

            <div className="mt-16 p-8 bg-white/[0.02] border border-white/5 rounded-2xl">
              <h5 className="text-xs font-bold tracking-widest uppercase mb-4 text-cyan-500">About the Craft</h5>
              <p className="text-sm text-gray-500 leading-relaxed font-light italic">
                "Color is the silent storyteller. It's the bridge between what the eye sees and what the heart feels. My mission is to build that bridge for every frame."
              </p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-3">
            <div className="w-5 h-5 bg-cyan-600 rounded-full blur-[2px]"></div>
            <span className="font-serif font-bold text-xl tracking-tight">Tarikul Islam</span>
          </div>
          <p className="text-[9px] text-gray-600 font-bold tracking-[0.4em] uppercase text-center md:text-left">
            Designed for Excellence • Powered by Gemini AI • © 2024
          </p>
          <div className="flex space-x-6">
            <button 
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
              className="group flex items-center space-x-3 text-[10px] font-bold tracking-widest uppercase text-gray-500 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <div className="w-8 h-8 border border-white/10 rounded-full flex items-center justify-center group-hover:border-cyan-500 transition-all">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
