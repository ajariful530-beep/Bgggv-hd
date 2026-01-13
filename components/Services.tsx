
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Expertise</h2>
          <p className="text-gray-500 leading-relaxed font-light text-lg">
            Pushing the boundaries of color science to create immersive visual experiences that resonate emotionally.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="p-8 border border-white/5 hover:border-blue-500/50 transition-all group bg-white/[0.02]">
              <div className="w-12 h-12 bg-blue-600/10 flex items-center justify-center rounded mb-6 group-hover:bg-blue-600 transition-colors">
                 {/* Icon placeholders */}
                 <div className="w-6 h-6 border-2 border-blue-400 rounded-sm"></div>
              </div>
              <h3 className="text-xl font-bold mb-4 tracking-tight">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-20 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
          <div className="flex items-center justify-center text-xl font-serif font-bold">REDPINE</div>
          <div className="flex items-center justify-center text-xl font-serif font-bold italic">ARRI</div>
          <div className="flex items-center justify-center text-xl font-serif font-bold">BLACKMAGIC</div>
          <div className="flex items-center justify-center text-xl font-serif font-bold">PANAVISION</div>
        </div>
      </div>
    </section>
  );
};

export default Services;
