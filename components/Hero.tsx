
import React from 'react';

interface HeroProps {
  content: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCTA: string;
    secondaryCTA: string;
    image: string;
  };
  appContent: {
    scoring: {
      progressLabel: string;
      setScoreLabel: string;
    }
  };
}

export const Hero: React.FC<HeroProps> = ({ content, appContent }) => {
  return (
    <section className="relative min-h-[90vh] pt-32 pb-20 padel-gradient overflow-hidden flex flex-col items-center justify-center text-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] bg-[radial-gradient(circle_at_center,rgba(190,242,100,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10 flex flex-col items-center">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 flex flex-col items-center">
          
          <h1 className="text-6xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter mb-8 italic uppercase">
            {content.title}
          </h1>

          <p className="description-text text-slate-400 text-xl md:text-3xl max-w-2xl mb-12 font-medium tracking-tight leading-snug">
            {content.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto px-4">
            <button onClick={() => window.open('https://app.padelscore.pro')} className="bg-lime-accent hover:bg-lime-400 text-slate-900 px-12 py-6 rounded-2xl font-black text-xl transition-all shadow-xl shadow-lime-500/10 active:scale-95 whitespace-nowrap uppercase tracking-widest">
              {content.primaryCTA}
            </button>
            <button onClick={() => document.getElementById('install')?.scrollIntoView({ behavior: 'smooth' })} className="group border-2 border-slate-700 hover:border-slate-500 hover:bg-white/5 text-white px-10 py-6 rounded-2xl font-black text-xl transition-all flex items-center justify-center gap-3 active:scale-95 whitespace-nowrap uppercase tracking-widest">
              <svg className="w-6 h-6 text-lime-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {content.secondaryCTA}
            </button>
          </div>
        </div>

        <div className="mt-24 w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
          <div className="relative group">
                <div className="relative bg-slate-800 rounded-[1rem] border-8 border-slate-900 shadow-2xl overflow-hidden aspect-[4/3] sm:aspect-[4/3] md:aspect-[4/3]">
                  <img 
                    src="/hero.png"
                    alt="Hero Background"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-lime-400/30 to-transparent" />
      
      {/* Marquee Section */}
      <div className="absolute bottom-0 left-0 w-full bg-slate-900/80 backdrop-blur-sm border-t border-white/5 py-4 overflow-hidden z-20">
        <div className="flex whitespace-nowrap animate-marquee">
          <span className="text-2xl md:text-4xl font-black text-white/40 uppercase tracking-tighter px-10">
            {content.marqueeText}
          </span>
          <span className="text-2xl md:text-4xl font-black text-white/40 uppercase tracking-tighter px-10">
            {content.marqueeText}
          </span>
          <span className="text-2xl md:text-4xl font-black text-white/40 uppercase tracking-tighter px-10">
            {content.marqueeText}
          </span>
          <span className="text-2xl md:text-4xl font-black text-white/40 uppercase tracking-tighter px-10">
            {content.marqueeText}
          </span>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};
