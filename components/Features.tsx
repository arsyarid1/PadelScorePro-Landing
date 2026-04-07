
import React from 'react';

interface FeaturesProps {
  content: {
    sectionLabel: string;
    sectionTitle: string;
    items: { icon: string; title: string; description: string }[];
    bonusTitle: string;
    bonusDescription: string;
  };
}

export const Features: React.FC<FeaturesProps> = ({ content }) => {
  return (
    <section id="features" className="py-32 bg-white relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-24">
          <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-4">
            {content.sectionLabel}
          </h2>
          <p className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            {content.sectionTitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.items.map((feature, idx) => (
            <div 
              key={idx} 
              className={`group p-10 rounded-[2.5rem] border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-all duration-500`}
            >
              <div className="text-5xl mb-8 bg-white w-20 h-20 rounded-3xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-lime-accent/10 transition-all duration-500">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-5 tracking-tight group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                {feature.description}
              </p>
            </div>
          ))}
          
          <div className="hidden lg:flex p-10 rounded-[2.5rem] bg-slate-900 text-white flex-col justify-center items-center text-center">
            <h4 className="text-xl font-black mb-4 italic uppercase tracking-tighter text-lime-accent">
              {content.bonusTitle}
            </h4>
            <p className="text-slate-400 text-sm font-medium mb-6">
              {content.bonusDescription}
            </p>
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
