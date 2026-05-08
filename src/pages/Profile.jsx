import React from 'react';
import Layout from '../components/layout/Layout';
import MoviePollCard from '../components/ui/MoviePollCard';
import { Settings2, Share2, MapPin, Calendar, CheckCircle2, TrendingUp, Users, Heart } from 'lucide-react';

const Profile = () => {
  const stats = [
    { label: 'Polls Created', value: '142', icon: TrendingUp },
    { label: 'Total Votes', value: '1.2M', icon: Users },
    { label: 'Avg. Rating', value: '4.9', icon: Heart },
  ];

  const myPolls = [
    { id: 1, title: "Best Sci-Fi Movie 2024", category: "MOVIES", votes: "45k", username: "Felix" },
    { id: 2, title: "Future of Remote Work", category: "BUSINESS", votes: "128k", username: "Felix" },
    { id: 3, title: "Next Mars Mission Goal", category: "SCIENCE", votes: "89k", username: "Felix" },
    { id: 4, title: "Universal Basic Income?", category: "POLITICS", votes: "210k", username: "Felix" },
  ];

  return (
    <Layout>
      <div className="py-10">
        {/* Profile Header */}
        <div className="relative h-[300px] rounded-3xl overflow-hidden mb-20 group">
          <img 
            src="https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" 
            alt="Banner" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent"></div>
          
          <div className="absolute -bottom-12 left-10 flex items-end gap-6">
            <div className="w-32 h-32 rounded-3xl bg-secondary border-4 border-bg-primary overflow-hidden shadow-2xl">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full" />
            </div>
            <div className="pb-4">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl font-black tracking-tighter">Felix <span className="text-blue">Kjellberg</span></h1>
                <CheckCircle2 size={20} className="text-blue fill-blue/20" />
              </div>
              <div className="flex items-center gap-4 text-secondary text-xs font-bold uppercase tracking-widest">
                <span className="flex items-center gap-1"><MapPin size={14} /> Sweden</span>
                <span className="flex items-center gap-1"><Calendar size={14} /> Joined April 2024</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 right-10 flex gap-3">
            <button className="p-3 glass rounded-xl text-white hover:text-blue transition-colors">
              <Share2 size={20} />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 glass rounded-xl text-white hover:text-blue transition-colors font-bold text-sm">
              <Settings2 size={18} /> Edit Profile
            </button>
          </div>
        </div>

        {/* Profile Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Stats */}
          <div className="space-y-6">
            <div className="card-premium p-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-6">About Me</h3>
              <p className="text-sm text-secondary leading-relaxed mb-6 font-medium">
                Professional poll creator and data enthusiast. Interested in tech trends, space exploration, and community-driven decision making.
              </p>
              <div className="space-y-4 pt-6 border-t border-main">
                {stats.map((stat, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted font-black uppercase text-[10px] tracking-widest">
                      <stat.icon size={14} />
                      {stat.label}
                    </div>
                    <div className="text-sm font-black text-white">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-premium p-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-6">Social Links</h3>
              <div className="space-y-3">
                {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                  <button key={social} className="w-full text-left py-2 text-sm font-bold text-secondary hover:text-white transition-colors flex items-center justify-between group">
                    {social}
                    <TrendingUp size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content (My Polls) */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-black uppercase tracking-widest">My Active <span className="text-blue">Polls</span></h2>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-blue text-black text-[10px] font-black rounded-lg uppercase tracking-widest">Published</button>
                <button className="px-4 py-2 glass text-secondary text-[10px] font-black rounded-lg uppercase tracking-widest">Drafts</button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {myPolls.map((poll) => (
                <MoviePollCard key={poll.id} poll={poll} />
              ))}
            </div>

            <div className="mt-12 card-premium p-8 border-dashed border-2 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-blue transition-all">
              <div className="w-16 h-16 rounded-2xl bg-secondary border border-main flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Plus size={32} className="text-secondary group-hover:text-blue" />
              </div>
              <h3 className="text-lg font-black mb-1">Create New Poll</h3>
              <p className="text-sm text-secondary font-medium">Ready to start another conversation?</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
