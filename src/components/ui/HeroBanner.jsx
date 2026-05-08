import React from 'react';
import { Play, BarChart3, Star } from 'lucide-react';

const HeroBanner = () => {
  return (
    <div className="relative overflow-hidden mb-16 rounded-[40px]" style={{ height: '85vh', width: '100%' }}>
      {/* Immersive Background */}
      <img 
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
        alt="Earth from Orbit"
        className="w-full h-full object-cover"
      />
      
      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 15% 50%, rgba(34, 197, 94, 0.1) 0%, transparent 50%)' }}></div>
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center z-10 px-8 md:px-20">
        <div className="flex items-center gap-2 mb-8">
          <div className="flex items-center gap-2 bg-blue/20 px-4 py-1.5 rounded-full border border-blue/30">
            <Star size={14} className="text-blue" fill="currentColor" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue">Featured Insight</span>
          </div>
        </div>
        
        <h1 className="text-white font-black mb-8 leading-[0.95] tracking-[-0.05em]" style={{ fontSize: 'clamp(3rem, 10vw, 5.5rem)', maxWidth: '900px' }}>
          The World's Leading <br />
          <span className="text-blue">Polling Intelligence</span>
        </h1>
        
        <p className="text-secondary mb-12 font-medium max-w-2xl leading-relaxed" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
          Uncover authentic human sentiment at scale. Join a global network of thinkers and decision-makers shaping the future through data-driven consensus.
        </p>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
          <button className="btn-glow-blue px-12 py-5 rounded-[20px] text-lg">
            <Play size={24} fill="black" />
            Launch Feed
          </button>
          <button className="glass flex items-center justify-center gap-3 px-12 py-5 rounded-[20px] text-white font-black text-lg border-white/10 hover:border-white transition-all">
            <BarChart3 size={24} />
            View Statistics
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
