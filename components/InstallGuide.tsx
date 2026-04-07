
import React, { useState } from 'react';

interface InstallGuideProps {
  content: {
    sectionLabel: string;
    sectionTitle: string;
    ctaText: string;
    ios: { label: string; steps: string[]; note: string };
    android: { label: string; steps: string[]; note: string };
    pwaBadge: string;
  };
  logoBadge: string;
}

export const InstallGuide: React.FC<InstallGuideProps> = ({ content, logoBadge }) => {
  const [activeTab, setActiveTab] = useState<'ios' | 'android'>('ios');
  const activeData = content[activeTab];

  return (
    <section id="install" className="py-32 bg-slate-950 text-white relative overflow-hidden scroll-mt-24">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#334155,transparent)] opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-sm font-black text-lime-400 uppercase tracking-[0.2em] mb-6">
              {content.sectionLabel}
            </h2>
            <p className="text-4xl md:text-7xl font-black mb-12 leading-[0.95] tracking-tighter">
              {content.sectionTitle}
            </p>

            <div className="flex gap-4 mb-10 bg-white/5 p-1.5 rounded-2xl border border-white/10 w-full md:w-fit">
              {(['ios', 'android'] as const).map(platform => (
                <button
                  key={platform}
                  onClick={() => setActiveTab(platform)}
                  className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                    activeTab === platform ? 'bg-white text-slate-900 shadow-xl' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {platform === 'ios' ? 'Apple iOS' : 'Google Android'}
                </button>
              ))}
            </div>
            
            <div className="space-y-12 animate-in fade-in slide-in-from-left-4 duration-500" key={activeTab}>
              <div className="space-y-6">
                <div className="flex gap-4 items-center mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                    <span className="text-2xl">{activeTab === 'ios' ? '🍎' : '🤖'}</span>
                  </div>
                  <h4 className="font-black text-xl tracking-tight italic">{activeData.label}</h4>
                </div>

                <div className="inline-flex items-center gap-3 px-4 py-2 bg-lime-accent/10 border border-lime-accent/20 rounded-xl mb-4">
                  <div className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                  <p className="text-sm text-lime-400 font-bold uppercase tracking-wider">
                    {activeData.note}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {activeData.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-4 items-start group">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] font-black text-lime-400 group-hover:bg-lime-accent group-hover:text-slate-900 transition-colors mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-slate-400 text-sm font-medium leading-relaxed group-hover:text-white transition-colors">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button onClick={() => window.open('https://app.padelscore.pro')} className="mt-16 bg-white text-slate-900 px-12 py-5 rounded-2xl font-black text-lg hover:bg-lime-accent transition-all active:scale-95 shadow-2xl flex items-center gap-3">
              {content.ctaText}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          <div className="relative group lg:block hidden">
            <div className="mx-auto w-[280px] h-[580px] bg-slate-800 rounded-[3rem] border-[12px] border-slate-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden ring-1 ring-white/10">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-20"></div>
               <img src="/mobile.png" alt="Mobile App" className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-20 -right-4 rounded-2xl shadow-2xl animate-bounce duration-[3s]">
               <img src="/logo.png" alt="Logo" className="w-20 h-20" />
            </div>
            <div className="absolute bottom-40 -left-8 bg-slate-900 p-4 rounded-2xl shadow-2xl border border-white/10 text-white transform -rotate-12">
               <p className="text-[10px] font-black uppercase tracking-widest">{content.pwaBadge}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
