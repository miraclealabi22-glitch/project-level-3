import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MoviePollCard from './MoviePollCard';

const PollRow = ({ title, polls }) => {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.7 
        : scrollLeft + clientWidth * 0.7;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-10 group/row">
      <h3 className="text-xl font-bold text-white mb-2 px-1 flex items-center gap-2">
        {title}
        <span className="text-[#9CA3AF] text-sm font-medium opacity-0 group-hover/row:opacity-100 transition-opacity cursor-pointer flex items-center gap-1">
          Explore All <ChevronRight size={14} />
        </span>
      </h3>
      
      <div className="relative">
        {/* Navigation Arrows */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 w-12 bg-black/40 text-white z-30 opacity-0 group-hover/row:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/60"
        >
          <ChevronLeft size={32} />
        </button>
        
        <div 
          ref={rowRef}
          className="streaming-row-container no-scrollbar"
        >
          {polls.map((poll) => (
            <MoviePollCard key={poll.id} poll={poll} />
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 w-12 bg-black/40 text-white z-30 opacity-0 group-hover/row:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/60"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
};

export default PollRow;
