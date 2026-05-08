import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { Plus, Trash2, Image as ImageIcon, Settings2, Sparkles, Send } from 'lucide-react';

const CreateElection = () => {
  const [options, setOptions] = useState(['', '']);
  const [title, setTitle] = useState('');

  const addOption = () => setOptions([...options, '']);
  const removeOption = (index) => setOptions(options.filter((_, i) => i !== index));

  return (
    <Layout>
      <div className="max-w-5xl mx-auto py-12 px-6">
        {/* Header Section */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 text-blue font-black uppercase tracking-[0.3em] mb-4 text-[0.65rem]">
              <div className="bg-blue/20 px-3 py-1 rounded-full flex items-center gap-2">
                <Sparkles size={12} fill="var(--kick-blue)" />
                CREATE PROTOCOL
              </div>
            </div>
            <h1 className="text-5xl font-black tracking-tighter text-white">
              Launch Your <span className="text-blue">Insight.</span>
            </h1>
            <p className="text-secondary mt-2 font-medium max-w-lg">
              Design high-fidelity polls and gather intelligence from a global network of decision-makers.
            </p>
          </div>
          
          <div className="flex gap-4">
            <button className="glass px-6 py-3 rounded-2xl text-white font-bold text-sm hover:border-white transition-all flex items-center gap-2">
              <Settings2 size={18} /> Advanced
            </button>
            <button className="btn-glow-blue px-8 py-3 rounded-2xl flex items-center gap-2">
              <Send size={18} /> Launch Poll
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Workspace */}
          <div className="lg:col-span-8 space-y-8">
            {/* Question Input */}
            <div className="card-premium p-10 bg-gradient-to-br from-white/5 to-transparent">
              <label className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-blue mb-6 block">Target Inquiry</label>
              <textarea 
                placeholder="What intelligence are you seeking?"
                className="w-full bg-secondary/50 border border-main rounded-2xl p-8 text-2xl font-black text-white focus:border-blue focus:bg-secondary transition-all min-h-[160px] resize-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Options Builder */}
            <div className="card-premium p-10">
              <div className="flex items-center justify-between mb-8">
                <label className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-blue block">Data Options</label>
                <div className="text-[10px] font-bold text-muted flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue"></div>
                  LIVE PREVIEW ACTIVE
                </div>
              </div>
              
              <div className="space-y-4">
                {options.map((option, index) => (
                  <div key={index} className="flex items-center gap-4 group">
                    <div className="flex-1 relative">
                      <div className="absolute left-6 top-1/2 -translate-y-1/2 text-blue font-black text-xs opacity-40">0{index + 1}</div>
                      <input 
                        type="text" 
                        placeholder={`Option Description`}
                        className="w-full bg-secondary/50 border border-main rounded-2xl py-5 pl-14 pr-14 text-white font-bold focus:border-blue focus:bg-secondary transition-all"
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...options];
                          newOptions[index] = e.target.value;
                          setOptions(newOptions);
                        }}
                      />
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ImageIcon size={20} className="text-muted cursor-pointer hover:text-white" />
                      </div>
                    </div>
                    {options.length > 2 && (
                      <button 
                        onClick={() => removeOption(index)}
                        className="w-14 h-14 flex items-center justify-center rounded-2xl glass text-red-500 hover:bg-red-500 hover:text-white transition-all border-none"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button 
                onClick={addOption}
                className="w-full mt-6 py-5 border-2 border-dashed border-main rounded-2xl text-secondary font-black text-xs uppercase tracking-widest hover:border-blue hover:text-blue transition-all flex items-center justify-center gap-3"
              >
                <Plus size={20} /> Add Insight Option
              </button>
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="card-premium p-8">
              <h3 className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-blue mb-8 flex items-center gap-2">
                <Settings2 size={16} />
                Protocol Config
              </h3>
              
              <div className="space-y-6">
                {[
                  { label: 'Anonymous Identity', active: true },
                  { label: 'Real-time Analytics', active: true },
                  { label: 'Global Discovery', active: false },
                  { label: 'Comment Intelligence', active: true },
                ].map((toggle, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white/80">{toggle.label}</span>
                    <div className={`w-12 h-6 rounded-full relative cursor-pointer transition-all ${toggle.active ? 'bg-blue' : 'bg-main'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${toggle.active ? 'right-1' : 'left-1'}`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-premium p-8 bg-blue/5 border-blue/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue flex items-center justify-center shadow-lg shadow-blue/20">
                  <Sparkles size={24} className="text-black" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-white">Pro Insight</h4>
                  <p className="text-[10px] text-blue font-bold">OPTIMIZED FOR TRENDING</p>
                </div>
              </div>
              <p className="text-xs text-secondary leading-relaxed mb-6">
                Your poll is set to reach the <strong>Global Trends</strong> row. Add a high-quality cover image to increase engagement by up to 40%.
              </p>
              <button className="w-full py-4 glass rounded-xl text-white font-black text-[10px] uppercase tracking-widest hover:border-white transition-all">
                Upload Cover Image
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CreateElection;
