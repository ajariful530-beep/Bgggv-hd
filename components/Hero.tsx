
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#050505]">
      {/* Background Abstract Light Leaks */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/10 blur-[120px] rounded-full"></div>
        <img 
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=2025" 
          alt="Cinematic Background" 
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-[#050505]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-4 mb-6">
            <span className="h-[1px] w-12 bg-cyan-500"></span>
            <span className="text-cyan-500 font-bold tracking-[0.4em] uppercase text-[10px]">Senior Digital Colorist</span>
          </div>
          
          <h1 className="text-7xl md:text-[120px] font-serif font-bold leading-[0.85] mb-8 tracking-tighter">
            Painting with <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600">Pure Light.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed font-light">
            I am <span className="text-white font-medium">Tarikul Islam</span>. I specialize in the architecture of mood, crafting cinematic looks that breathe life into narratives through advanced color science and aesthetic intuition.
          </p>
          
          <div className="flex flex-wrap gap-6">
            <a 
              href="#portfolio" 
              className="group relative px-10 py-5 bg-white text-black font-bold rounded-full overflow-hidden transition-all text-center tracking-[0.2em] uppercase text-xs"
            >
              <span className="relative z-10">Explore Gallery</span>
              <div className="absolute inset-0 bg-cyan-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
            <a 
              href="#ai-editor" 
              className="px-10 py-5 border border-white/10 hover:border-cyan-500 text-white font-bold rounded-full transition-all text-center tracking-[0.2em] uppercase text-xs backdrop-blur-md"
            >
              Enter AI Lab
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:flex flex-col items-end space-y-4 opacity-30">
        <span className="text-[10px] font-bold tracking-[0.5em] uppercase vertical-text transform rotate-180" style={{ writingMode: 'vertical-rl' }}>
          SCROLL TO EXPLORE
        </span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
