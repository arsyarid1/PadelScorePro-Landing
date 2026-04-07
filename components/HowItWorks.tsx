
import React from 'react';

interface HowItWorksProps {
  content: {
    sectionLabel: string;
    sectionTitle: string;
    items: { stepNumber: number; title: string; description: string }[];
    footerTagline: string;
    footerStats: string[];
  };
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ content }) => {
  return (
    <section id="how-it-works" className="py-32 bg-slate-50 relative overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-sm font-black text-lime-600 uppercase tracking-[0.2em] mb-4">
            {content.sectionLabel}
          </h2>
          <p className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">
            {content.sectionTitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {content.items.map((step, idx) => (
            <div key={step.stepNumber} className="relative group">
              {idx < content.items.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[2px] bg-slate-200 -z-0">
                  <div className="h-full bg-lime-accent w-0 group-hover:w-full transition-all duration-700"></div>
                </div>
              )}
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-slate-900 text-lime-accent rounded-2xl flex items-center justify-center text-2xl font-black mb-8 shadow-lg transform group-hover:scale-110 group-hover:-rotate-3 transition-all">
                  {step.stepNumber}
                </div>
                <h3 className="text-xl lg:text-2xl font-black text-slate-900 mb-4 tracking-tight">{step.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed text-sm lg:text-base">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-8 bg-white rounded-3xl border border-slate-100 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-lime-accent/10 rounded-full flex items-center justify-center text-lime-600">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
               </svg>
            </div>
            <p className="text-slate-900 font-black italic uppercase tracking-tighter">
              {content.footerTagline}
            </p>
          </div>
          <div className="h-px w-full md:w-px md:h-8 bg-slate-100" />
          <div className="text-slate-400 text-sm font-bold flex gap-6">
            {content.footerStats.map((stat, i) => (
              <span key={i} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-lime-400" /> {stat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
