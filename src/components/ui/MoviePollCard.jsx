import React from 'react';
import { Play, Plus } from 'lucide-react';

const MoviePollCard = ({ poll }) => {
  return (
    <div className="movie-poll-card group" style={{ width: '320px', height: '460px' }}>
      {/* Background Image */}
      <img 
        src={poll.image || `https://api.dicebear.com/7.x/shapes/svg?seed=${poll.id}&backgroundColor=1F2937`} 
        alt={poll.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Premium Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute inset-0 ring-1 ring-white/10 rounded-[20px] pointer-events-none group-hover:ring-blue/50 transition-all"></div>
      
      {/* Content Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue bg-blue/10 px-3 py-1 rounded-full border border-blue/20">
            {poll.category}
          </span>
          <span className="text-[10px] font-bold text-white/40 tracking-widest">• {poll.votes} ANALYSIS</span>
        </div>

        <h4 className="text-white font-black text-xl leading-tight mb-6 group-hover:text-blue transition-colors">
          {poll.title}
        </h4>

        {/* Quick Actions Reveal */}
        <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
          <button className="flex-1 bg-white text-black py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue transition-colors">
            <Play size={14} fill="black" />
            Join Sync
          </button>
          <button className="w-12 h-12 glass rounded-xl flex items-center justify-center text-white hover:text-blue transition-colors">
            <Plus size={20} />
          </button>
        </div>

        <div className="mt-6 flex items-center gap-2 text-white/30 text-[10px] font-black uppercase tracking-widest group-hover:text-white/60 transition-colors">
          <div className="w-5 h-5 rounded-full overflow-hidden border border-white/10">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${poll.username}`} 
              alt="" 
              className="w-full h-full object-cover"
            />
          </div>
          @{poll.username}
        </div>
      </div>
    </div>
  );
};

export default MoviePollCard;
