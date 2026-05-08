import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PollPosterCard from './PollPosterCard';

const PollScrollRow = ({ title, polls }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-4 py-lg-5">
      <div className="d-flex align-items-center justify-content-between mb-4 px-3 px-lg-5">
        <h2 className="fs-5 fs-lg-4 fw-black text-white m-0 tracking-tight">{title}</h2>
        <button className="btn btn-link text-secondary fw-bold text-decoration-none p-0 hover-white small">View All</button>
      </div>

      <div className="position-relative group-row">
        {/* Navigation Arrows (Only on large screens) */}
        <button 
          onClick={() => scroll('left')}
          className="position-absolute start-0 top-50 translate-middle-y z-3 d-none d-lg-flex btn btn-dark opacity-0 reveal-on-hover border-0 rounded-start-0 rounded-end-3"
          style={{ height: '100px', backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)' }}
        >
          <ChevronLeft size={32} />
        </button>

        <button 
          onClick={() => scroll('right')}
          className="position-absolute end-0 top-50 translate-middle-y z-3 d-none d-lg-flex btn btn-dark opacity-0 reveal-on-hover border-0 rounded-end-0 rounded-start-3"
          style={{ height: '100px', backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)' }}
        >
          <ChevronRight size={32} />
        </button>

        {/* Horizontal Scroll on Desktop, Stacked on Mobile */}
        <div 
          ref={scrollRef}
          className="d-flex flex-column flex-lg-row gap-3 gap-lg-4 overflow-auto no-scrollbar px-3 px-lg-5 pb-3"
          onWheel={(e) => {
            if (window.innerWidth >= 1024 && e.deltaY !== 0) {
              scrollRef.current.scrollLeft += e.deltaY;
            }
          }}
        >
          {polls.map((poll) => (
            <div key={poll.id} className="w-100 w-lg-auto d-flex justify-content-center justify-content-lg-start">
              <PollPosterCard poll={poll} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );


};

export default PollScrollRow;
