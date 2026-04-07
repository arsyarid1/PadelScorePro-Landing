
import React from 'react';

interface AudienceProps {
  content: {
    sectionLabel: string;
    sectionTitle: string;
    statLabel: string;
    items: { title: string; description: string; icon?: string }[];
  };
}

export const TargetUsers: React.FC<AudienceProps> = ({ content }) => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
           <div className="max-w-2xl">
              <h2 className="text-sm font-black text-lime-600 uppercase tracking-[0.2em] mb-4">
                {content.sectionLabel}
              </h2>
              <p className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                {content.sectionTitle}
              </p>
           </div>
           <div className="hidden md:block">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4, 5].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+100}/60/60`} className="w-16 h-16 rounded-full border-4 border-white shadow-lg" alt="User" />
                ))}
                <div className="w-16 h-16 rounded-full border-4 border-white bg-lime-accent flex items-center justify-center font-black text-slate-900 text-xs shadow-lg">
                  {content.statLabel}
                </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.items.map((user, idx) => (
            <div 
              key={idx} 
              className="group p-8 rounded-[2.5rem] bg-slate-900 text-white hover:bg-slate-800 transition-all duration-500 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -right-4 -bottom-4 opacity-5 text-9xl transform rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                {user.icon}
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-lime-accent group-hover:text-slate-900 transition-colors duration-500">
                  {user.icon || '👤'}
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tight group-hover:text-lime-accent transition-colors italic uppercase">
                  {user.title}
                </h3>
                <p className="text-slate-400 font-medium leading-relaxed text-sm">
                  {user.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
