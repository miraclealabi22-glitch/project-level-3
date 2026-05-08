import React from 'react';
import Layout from '../components/layout/Layout';
import MoviePollCard from '../components/ui/MoviePollCard';
import { Search, Filter, Grid, List, Sparkles } from 'lucide-react';

const Elections = () => {
  const categories = [
    "All Polls", "Politics", "Technology", "Entertainment", "Sports", "Science", "Lifestyle", "Finance"
  ];

  const polls = [
    { id: 1, title: "Best Sci-Fi Movie 2024", category: "MOVIES", votes: "45k", username: "cinephile" },
    { id: 2, title: "Future of Remote Work", category: "BUSINESS", votes: "128k", username: "work_pro" },
    { id: 3, title: "Next Mars Mission Goal", category: "SCIENCE", votes: "89k", username: "space_x" },
    { id: 4, title: "Universal Basic Income?", category: "POLITICS", votes: "210k", username: "policy_maker" },
    { id: 5, title: "Best Pizza Topping", category: "LIFESTYLE", votes: "15k", username: "foodie" },
    { id: 6, title: "Electric vs Hydrogen", category: "AUTO", votes: "67k", username: "gearhead" },
    { id: 7, title: "iPhone 16 vs S24 Ultra", category: "TECH", votes: "12k", username: "tech_guru" },
    { id: 8, title: "Best Summer Destination", category: "TRAVEL", votes: "8k", username: "nomad" },
  ];

  return (
    <Layout>
      <div className="py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tighter mb-2">Explore <span className="text-blue">Network.</span></h1>
            <p className="text-secondary text-sm font-medium">Discover trending polls from creators across the globe.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted group-hover:text-white transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search polls, tags, or users..." 
                className="bg-secondary border border-main rounded-xl py-4 pl-12 pr-6 text-sm text-white w-[300px] focus:border-blue focus:w-[400px] transition-all"
              />
            </div>
            <button className="p-4 glass rounded-xl text-white hover:text-blue transition-colors">
              <Filter size={20} />
            </button>
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar mb-12 pb-2">
          {categories.map((cat, i) => (
            <button 
              key={i} 
              className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all
                ${i === 0 ? 'bg-blue text-black shadow-[0_0_20px_var(--kick-blue-glow)]' : 'glass text-secondary hover:text-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Content Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-secondary">
            <Sparkles size={14} className="text-blue" />
            Showing 2,841 Polls
          </div>
          <div className="flex items-center gap-2 p-1 bg-secondary border border-main rounded-lg">
            <button className="p-2 bg-main text-white rounded-md"><Grid size={16} /></button>
            <button className="p-2 text-muted hover:text-white"><List size={16} /></button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {polls.map((poll) => (
            <MoviePollCard key={poll.id} poll={poll} />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-20 flex justify-center">
          <button className="px-10 py-4 border border-main rounded-xl text-secondary font-black text-sm uppercase tracking-widest hover:border-blue hover:text-blue transition-all">
            Load More Results
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Elections;
