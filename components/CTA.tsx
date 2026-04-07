
import React from 'react';

interface CTAProps {
  content: {
    title: string;
    description: string;
    buttonText: string;
  };
}

export const CTA: React.FC<CTAProps> = ({ content }) => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="bg-lime-accent rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.95]">
                {content.title}
              </h2>
              <p className="text-xl text-slate-800 font-bold mb-12 max-w-2xl mx-auto opacity-80 leading-relaxed">
                {content.description}
              </p>
              <button 
               onClick={() => window.open('https://app.padelscore.pro')}
               className="bg-slate-900 text-white px-12 py-6 rounded-3xl font-black text-2xl hover:bg-slate-800 transition-all shadow-xl active:scale-95">
                {content.buttonText}
              </button>
            </div>

            <div className="absolute -right-20 -bottom-20 w-80 h-80 border-[40px] border-slate-900/5 rounded-full"></div>
         </div>
      </div>
    </section>
  );
};
