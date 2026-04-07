
import React from 'react';

export const AdminDashboard: React.FC = () => {
  const stats = [
    { label: 'Active Sessions', value: '142', change: '+12%', icon: '🎾' },
    { label: 'PWA Installs', value: '1,240', change: '+5%', icon: '📲' },
    { label: 'New Messages', value: '12', change: 'New', icon: '📩' },
    { label: 'Matches Scored', value: '24.5k', change: '+18%', icon: '🏆' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="mb-12">
        <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">System Overview</h2>
        <p className="text-slate-500 font-medium mt-2 italic flex items-center gap-2 uppercase text-xs tracking-widest">
          <span className="w-2 h-2 rounded-full bg-lime-accent" /> Live data for PadelScore Pro
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className="text-4xl group-hover:scale-110 transition-transform">{stat.icon}</div>
              <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${stat.change.includes('+') ? 'bg-lime-accent text-slate-900' : 'bg-slate-900 text-white'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-1">{stat.value}</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-lime-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="relative z-10 max-w-xl">
          <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-6 leading-none">Welcome back, Admin.</h3>
          <p className="text-slate-400 font-medium mb-10 leading-relaxed">
            All systems are operational. You are currently editing the <strong>v1.2.1</strong> CMS schema. Changes are applied instantly to the production build upon publishing.
          </p>
          <div className="flex gap-4">
             <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-lime-accent animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest">System Live</span>
             </div>
             <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
               <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Last Publish: 2h ago</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
