
import React from 'react';
import { AppViewSchema } from '../cms/content';

interface AppViewProps {
  content: AppViewSchema;
  onBack: () => void;
  logoBadge: string;
}

export const AppView: React.FC<AppViewProps> = ({ content, onBack, logoBadge }) => {
  return (
    <div className="pt-40 pb-20 px-4 text-center max-w-4xl mx-auto min-h-[70vh] flex flex-col items-center justify-center">
      <div className="relative group mb-12">
        <div className="absolute -inset-4 bg-lime-accent/20 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
        <div className="relative w-24 h-24 bg-lime-accent rounded-3xl flex items-center justify-center text-slate-900 font-black text-4xl shadow-2xl active:scale-90 transition-transform">
          {logoBadge}
        </div>
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-lime-accent text-[10px] font-black uppercase tracking-widest mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse"></span>
        {content.status}
      </div>

      <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight italic uppercase italic">
        {content.title}
      </h1>
      
      <p className="text-slate-500 font-medium mb-12 text-lg max-w-lg mx-auto">
        {content.description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-16 opacity-40 grayscale">
         <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {content.placeholders.analytics}
         </div>
         <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {content.placeholders.monetization}
         </div>
         <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {content.placeholders.tournaments}
         </div>
      </div>

      <button 
        onClick={onBack}
        className="group flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-slate-800 transition-all shadow-xl active:scale-95"
      >
        <svg className="w-5 h-5 text-lime-accent group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        {content.backButton}
      </button>
    </div>
  );
};
