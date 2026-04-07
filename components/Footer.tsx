
import React from 'react';
import { Locale } from '../cms/content';

interface FooterProps {
  content: {
    tagline: string;
    copyright: string;
    links: { label: string; href: string }[];
    regionLabel: string;
    showLanguageToggle: boolean;
    hiddenButton: {
      label: string;
      message: string;
    };
  };
  logoText: string;
  onNavigate: (href: string) => void;
  onOpenCMS: () => void;
  currentLocale: Locale;
  onToggleLanguage: () => void;
}

export const Footer: React.FC<FooterProps> = ({ content, logoText, onNavigate, onOpenCMS, currentLocale, onToggleLanguage }) => {
  const handleHiddenClick = () => {
    onOpenCMS();
  };

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-slate-50 py-20 text-slate-400 border-t border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-slate-900 font-black text-xl md:text-2xl mb-6 tracking-tighter italic">
          {logoText} — <span className="text-slate-400 font-bold not-italic">{content.tagline}</span>
        </p>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-10">
           <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em]">
             {content.links.map(link => (
               <button 
                key={link.label} 
                onClick={(e) => handleLinkClick(e, link.href)} 
                className="hover:text-slate-900 transition-colors uppercase font-black"
               >
                 {link.label}
               </button>
             ))}
           </div>
           
           {content.showLanguageToggle && (
             <>
               <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-200"></div>
               <div className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3">
                 <span className="text-slate-300">{content.regionLabel}:</span>
                 <button 
                    onClick={() => currentLocale !== 'en' && onToggleLanguage()}
                    className={`${currentLocale === 'en' ? 'text-slate-900 font-black' : 'text-slate-400 hover:text-slate-600 font-bold'} transition-colors`}
                 >
                    EN
                 </button>
                 <span className="text-slate-200">/</span>
                 <button 
                    onClick={() => currentLocale !== 'id' && onToggleLanguage()}
                    className={`${currentLocale === 'id' ? 'text-slate-900 font-black' : 'text-slate-400 hover:text-slate-600 font-bold'} transition-colors`}
                 >
                    ID
                 </button>
               </div>
             </>
           )}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-40">
            {content.copyright}
          </p>
          
          <button 
            onClick={handleHiddenClick}
            className="px-3 py-1 rounded-full"
          >
          </button>
        </div>
      </div>

      <button 
        onClick={handleHiddenClick}
        className="absolute bottom-4 right-4 w-2 h-2 bg-slate-200 hover:bg-lime-400 rounded-full transition-colors cursor-pointer"
        title={content.hiddenButton.label}
      />
    </footer>
  );
};
