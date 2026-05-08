import React from 'react';
import Layout from '../components/layout/Layout';
import { TrendingUp, Users, Globe, Zap, ArrowUpRight, ArrowDownRight, Sparkles, Activity } from 'lucide-react';

const Analysis = () => {
  const stats = [
    { label: 'Network Reach', value: '1.24M', change: '+18.4%', icon: Globe, color: 'text-blue' },
    { label: 'Active Analysts', value: '42.8k', change: '+5.2%', icon: Users, color: 'text-blue' },
    { label: 'Sync Velocity', value: '0.8s', change: '-2.1%', icon: Zap, color: 'text-yellow' },
    { label: 'Total Consensus', value: '8.5M', change: '+12%', icon: Activity, color: 'text-purple' },
  ];

  return (
    <Layout>
      <div className="py-12 px-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 text-blue font-black uppercase tracking-[0.3em] mb-4 text-[0.65rem]">
            <div className="bg-blue/20 px-3 py-1 rounded-full flex items-center gap-2">
              <Sparkles size={12} fill="var(--kick-blue)" />
              REAL-TIME INTELLIGENCE
            </div>
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white">
            Network <span className="text-blue">Analytics.</span>
          </h1>
          <p className="text-secondary mt-2 font-medium max-w-2xl">
            Live behavioral data and demographic sentiment analysis across the global Pollify intelligence network.
          </p>
        </div>

        {/* Stats Pulse */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="card-premium p-8 relative overflow-hidden group hover:border-blue/50 transition-all">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue/5 blur-3xl rounded-full -mr-8 -mt-8 group-hover:bg-blue/10 transition-all"></div>
              <div className="flex items-center justify-between mb-6">
                <div className={`p-4 rounded-2xl glass ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-black ${stat.change.startsWith('+') ? 'text-blue' : 'text-red-500'} bg-black/40 px-2 py-1 rounded-full`}>
                  {stat.change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.change}
                </div>
              </div>
              <div className="text-4xl font-black text-white mb-1 tracking-tight">{stat.value}</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Visualizer */}
          <div className="lg:col-span-2 card-premium p-10 h-[500px] relative overflow-hidden">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h3 className="text-xl font-black text-white mb-1">Sentiment Velocity</h3>
                <p className="text-[10px] text-secondary font-black uppercase tracking-widest">Global Aggregate • Live Stream</p>
              </div>
              <div className="flex gap-2 glass p-1 rounded-xl">
                {['1H', '24H', '7D', 'ALL'].map(t => (
                  <button key={t} className={`px-4 py-2 rounded-lg text-[10px] font-black tracking-widest transition-all ${t === '24H' ? 'bg-blue text-black' : 'text-secondary hover:text-white'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Abstract Visual representation of data */}
            <div className="absolute inset-x-10 bottom-10 top-36 flex items-end gap-3">
              {[60, 40, 85, 30, 95, 55, 75, 45, 90, 65, 80, 50, 70, 40, 95, 60, 85, 45, 70, 100].map((h, i) => (
                <div key={i} className="flex-1 group/bar relative">
                  <div 
                    className="w-full bg-gradient-to-t from-blue/20 via-blue/60 to-blue rounded-t-lg transition-all duration-700 hover:brightness-125" 
                    style={{ height: `${h}%`, transitionDelay: `${i * 50}ms` }}
                  ></div>
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 glass px-3 py-1 rounded-lg text-[10px] font-black text-white opacity-0 group-hover/bar:opacity-100 transition-all pointer-events-none whitespace-nowrap">
                    {h * 12}K
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side Intelligence */}
          <div className="space-y-8">
            <div className="card-premium p-8">
              <h3 className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-blue mb-8 flex items-center gap-2">
                <TrendingUp size={16} />
                HOT SECTORS
              </h3>
              <div className="space-y-6">
                {[
                  { label: 'Technology', val: 94, color: 'bg-blue' },
                  { label: 'Finance', val: 72, color: 'bg-blue' },
                  { label: 'Environment', val: 64, color: 'bg-purple' },
                  { label: 'Politics', val: 48, color: 'bg-yellow' },
                ].map((sector, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                      <span className="text-white/80">{sector.label}</span>
                      <span className="text-blue">{sector.val}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className={`h-full ${sector.color} rounded-full`} style={{ width: `${sector.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-premium p-8 bg-blue/5 border-blue/20 group cursor-pointer hover:border-blue transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-blue flex items-center justify-center shadow-lg shadow-blue/20 group-hover:scale-110 transition-transform">
                  <Globe size={28} className="text-white" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-white">Heatmap Access</h4>
                  <p className="text-[10px] text-blue font-bold">PREMIUM ONLY</p>
                </div>
              </div>
              <p className="text-xs text-secondary leading-relaxed mb-8">
                Unlock geographic heatmaps and demographic segmentation to see <strong>who</strong> is voting and <strong>where</strong> they are located.
              </p>
              <button className="w-full py-4 btn-glow-blue text-[10px] uppercase tracking-widest">Upgrade to Pro</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Analysis;
