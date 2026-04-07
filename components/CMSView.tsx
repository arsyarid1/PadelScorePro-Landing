
import React, { useState, useEffect } from 'react';
import { ContentSchema, Locale } from '../cms/content';

interface CMSViewProps {
  allContent: Record<Locale, ContentSchema>;
  onUpdate: (data: Record<Locale, ContentSchema>) => void;
  onClose: () => void;
}

type CMSTab = 'hero' | 'features' | 'process' | 'audience' | 'install' | 'cta' | 'contact' | 'app' | 'footer';

// Sub-components moved OUTSIDE to prevent re-mounting on every keystroke
const SectionTitle = ({ 
  title, 
  subtitle, 
  sectionKey, 
  onAdd, 
  isVisible, 
  onToggle 
}: { 
  title: string; 
  subtitle: string; 
  sectionKey?: keyof ContentSchema['landing']; 
  onAdd?: () => void;
  isVisible?: boolean;
  onToggle?: () => void;
}) => (
  <div className="mb-12 border-b border-slate-100 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
    <div className="flex-grow">
      <div className="flex items-center gap-4 mb-1">
         <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">{title}</h2>
         {sectionKey && onToggle && (
           <button 
              type="button"
              onClick={onToggle}
              className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border transition-all ${
                isVisible 
                ? 'bg-lime-accent text-slate-900 border-lime-accent' 
                : 'bg-red-50 text-red-400 border-red-200'
              }`}
           >
              {isVisible ? 'ACTIVE' : 'HIDDEN'}
           </button>
         )}
      </div>
      <p className="text-slate-500 text-sm font-medium mt-3 flex items-center gap-2 italic">
        <span className="w-2 h-2 rounded-full bg-lime-accent" /> {subtitle}
      </p>
    </div>
    {onAdd && (
      <button 
        type="button"
        onClick={onAdd}
        className="bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-lime-accent hover:text-slate-900 transition-all active:scale-95 flex items-center gap-2 shadow-lg"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
        </svg>
        Add Item
      </button>
    )}
  </div>
);

const FormField = ({ label, helper, children }: { label: string; helper?: string; children?: React.ReactNode }) => (
  <div className="mb-8 group last:mb-0">
    <div className="flex justify-between items-end mb-2.5">
      <label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 group-focus-within:text-slate-900 transition-colors">
        {label}
      </label>
      {helper && (
        <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">{helper}</span>
      )}
    </div>
    {children}
  </div>
);

export const CMSView: React.FC<CMSViewProps> = ({ allContent, onUpdate, onClose }) => {
  const [data, setData] = useState<Record<Locale, ContentSchema>>(allContent);
  const [activeTab, setActiveTab] = useState<CMSTab>('hero');
  const [editLocale, setEditLocale] = useState<Locale>('en');
  const [installActiveTab, setInstallActiveTab] = useState<'ios' | 'android'>('ios');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    setData(allContent);
  }, [allContent]);

  const currentData = data[editLocale] || allContent[editLocale];

  const updateField = (path: string, value: any) => {
    const newData = JSON.parse(JSON.stringify(data));
    const keys = path.split('.');
    let current: any = newData[editLocale];
    
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) current[keys[i]] = {};
      current = current[keys[i]];
    }
    
    current[keys[keys.length - 1]] = value;
    setData(newData);
    onUpdate(newData);
  };

  const handleSave = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 1500);
    }, 800);
  };

  const updateItemInArray = (path: string, index: number, field: string, value: any) => {
    const keys = path.split('.');
    const newData = JSON.parse(JSON.stringify(data));
    let current: any = newData[editLocale];
    
    for (const key of keys) {
      current = current[key];
    }
    
    if (Array.isArray(current)) {
      current[index] = { ...current[index], [field]: value };
      setData(newData);
      onUpdate(newData);
    }
  };

  const removeItemFromArray = (path: string, index: number) => {
    const keys = path.split('.');
    const newData = JSON.parse(JSON.stringify(data));
    let current: any = newData[editLocale];
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    
    const arrayKey = keys[keys.length - 1];
    if (Array.isArray(current[arrayKey])) {
      current[arrayKey] = current[arrayKey].filter((_: any, i: number) => i !== index);
      setData(newData);
      onUpdate(newData);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden admin-theme">
      <aside className="w-full md:w-80 bg-white border-r border-slate-100 flex flex-col shrink-0 overflow-hidden shadow-inner">
        <div className="p-8 border-b border-slate-100">
           <FormField label="Edit Language" helper="Switch context">
             <div className="flex gap-2 p-1 bg-slate-50 rounded-xl border border-slate-100">
                {(['en', 'id'] as const).map(loc => (
                  <button
                    key={loc}
                    onClick={() => setEditLocale(loc)}
                    className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                      editLocale === loc ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    {loc.toUpperCase()}
                  </button>
                ))}
             </div>
           </FormField>
        </div>

        <nav className="flex-grow overflow-y-auto p-6 space-y-1">
          {[
            { id: 'hero', label: 'Hero Interface', icon: '⚡' },
            { id: 'features', label: 'Features Stack', icon: '🧩' },
            { id: 'process', label: 'How It Works', icon: '🔄' },
            { id: 'audience', label: 'Target Audience', icon: '👥' },
            { id: 'install', label: 'Install Guide', icon: '📲' },
            { id: 'cta', label: 'Call To Action', icon: '📣' },
            { id: 'contact', label: 'Contact Page', icon: '📩' },
            { id: 'app', label: 'App Settings', icon: '⚙️' },
            { id: 'footer', label: 'Footer Base', icon: '⚓' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as CMSTab)}
              className={`w-full flex items-center gap-4 px-5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab.id 
                  ? 'bg-slate-50 text-slate-900 border-l-4 border-lime-accent' 
                  : 'text-slate-400 hover:text-slate-900'
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-grow flex flex-col bg-slate-50 overflow-hidden relative">
        <header className="h-24 px-10 border-b border-slate-100 flex items-center justify-between sticky top-0 z-20 bg-white/80 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Editor:</span>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 bg-lime-accent px-3 py-1.5 rounded-lg">
              {activeTab.toUpperCase()} ({editLocale.toUpperCase()})
            </span>
          </div>

          <button 
            onClick={handleSave}
            disabled={saveStatus !== 'idle'}
            className="bg-slate-900 text-white px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-3 shadow-xl"
          >
            {saveStatus === 'idle' ? 'Publish Live' : saveStatus === 'saving' ? 'Processing...' : 'Published! ✅'}
          </button>
        </header>

        <div className="flex-grow overflow-y-auto p-12 md:p-20 max-w-5xl mx-auto w-full">
          {activeTab === 'hero' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <SectionTitle 
                title="Hero" 
                subtitle="Primary visuals." 
                sectionKey="hero" 
                isVisible={currentData.landing.hero.visible}
                onToggle={() => updateField('landing.hero.visible', !currentData.landing.hero.visible)}
              />
              <FormField label="Badge Icon">
                <input type="text" value={currentData.landing.hero.badge || ""} onChange={(e) => updateField('landing.hero.badge', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
              </FormField>
              <FormField label="Headline">
                <input type="text" value={currentData.landing.hero.title || ""} onChange={(e) => updateField('landing.hero.title', e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 font-black text-2xl focus:outline-none focus:border-lime-accent" />
              </FormField>
              <FormField label="Subheadline">
                <textarea value={currentData.landing.hero.subtitle || ""} onChange={(e) => updateField('landing.hero.subtitle', e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-slate-500 font-medium h-32 resize-none focus:outline-none focus:border-lime-accent" />
              </FormField>
              <FormField label="Marquee Text">
                <input type="text" value={currentData.landing.hero.marqueeText || ""} onChange={(e) => updateField('landing.hero.marqueeText', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold focus:outline-none focus:border-lime-accent" />
              </FormField>
              <div className="grid grid-cols-2 gap-8">
                <FormField label="Primary CTA">
                  <input type="text" value={currentData.landing.hero.primaryCTA || ""} onChange={(e) => updateField('landing.hero.primaryCTA', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
                <FormField label="Secondary CTA">
                  <input type="text" value={currentData.landing.hero.secondaryCTA || ""} onChange={(e) => updateField('landing.hero.secondaryCTA', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <SectionTitle 
                title="Features" 
                subtitle="Manage capabilities stack." 
                sectionKey="features" 
                isVisible={currentData.landing.features.visible}
                onToggle={() => updateField('landing.features.visible', !currentData.landing.features.visible)}
                onAdd={() => {
                  const newItems = [...currentData.landing.features.items, { icon: '🎾', title: 'New Feature', description: 'Description' }];
                  updateField('landing.features.items', newItems);
                }}
              />
              <div className="grid grid-cols-2 gap-8 mb-12">
                <FormField label="Section Label">
                  <input type="text" value={currentData.landing.features.sectionLabel || ""} onChange={(e) => updateField('landing.features.sectionLabel', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
                <FormField label="Section Title">
                  <input type="text" value={currentData.landing.features.sectionTitle || ""} onChange={(e) => updateField('landing.features.sectionTitle', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
              </div>
              <div className="space-y-8">
                {currentData.landing.features.items.map((item, idx) => (
                  <div key={idx} className="p-8 bg-white border border-slate-100 rounded-[2.5rem] relative">
                    <button 
                      onClick={() => removeItemFromArray('landing.features.items', idx)}
                      className="absolute top-4 right-4 text-red-400 hover:text-red-600 p-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                    <div className="flex gap-6 mb-6">
                      <div className="w-20">
                        <FormField label="Icon">
                          <input type="text" value={item.icon || ""} onChange={(e) => updateItemInArray('landing.features.items', idx, 'icon', e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-center text-2xl" />
                        </FormField>
                      </div>
                      <div className="flex-grow">
                        <FormField label="Title">
                          <input type="text" value={item.title || ""} onChange={(e) => updateItemInArray('landing.features.items', idx, 'title', e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-slate-900 font-bold" />
                        </FormField>
                      </div>
                    </div>
                    <FormField label="Description">
                      <textarea value={item.description || ""} onChange={(e) => updateItemInArray('landing.features.items', idx, 'description', e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-slate-500 font-medium h-24 resize-none" />
                    </FormField>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'process' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <SectionTitle 
                title="How It Works" 
                subtitle="User journey." 
                sectionKey="howItWorks" 
                isVisible={currentData.landing.howItWorks.visible}
                onToggle={() => updateField('landing.howItWorks.visible', !currentData.landing.howItWorks.visible)}
                onAdd={() => {
                  const newItems = [...currentData.landing.howItWorks.items, { stepNumber: currentData.landing.howItWorks.items.length + 1, title: 'New Step', description: 'Description' }];
                  updateField('landing.howItWorks.items', newItems);
                }}
              />
              <div className="grid grid-cols-2 gap-8 mb-12">
                <FormField label="Section Label">
                  <input type="text" value={currentData.landing.howItWorks.sectionLabel || ""} onChange={(e) => updateField('landing.howItWorks.sectionLabel', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
                <FormField label="Section Title">
                  <input type="text" value={currentData.landing.howItWorks.sectionTitle || ""} onChange={(e) => updateField('landing.howItWorks.sectionTitle', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
              </div>
              <div className="space-y-6">
                {currentData.landing.howItWorks.items.map((step, idx) => (
                  <div key={idx} className="p-8 bg-white border border-slate-100 rounded-[2.5rem] flex gap-8 items-start relative group">
                    <div className="w-14 h-14 bg-slate-900 text-lime-accent rounded-2xl flex items-center justify-center font-black text-xl shrink-0">{step.stepNumber}</div>
                    <div className="flex-grow space-y-4">
                      <input type="text" value={step.title || ""} onChange={(e) => updateItemInArray('landing.howItWorks.items', idx, 'title', e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-slate-900 font-bold" />
                      <textarea value={step.description || ""} onChange={(e) => updateItemInArray('landing.howItWorks.items', idx, 'description', e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-slate-500 font-medium h-20 resize-none" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'audience' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <SectionTitle 
                title="Target Audience" 
                subtitle="User segments." 
                sectionKey="audience" 
                isVisible={currentData.landing.audience.visible}
                onToggle={() => updateField('landing.audience.visible', !currentData.landing.audience.visible)}
                onAdd={() => {
                  const newItems = [...currentData.landing.audience.items, { title: 'New Audience', description: 'Description', icon: '👤' }];
                  updateField('landing.audience.items', newItems);
                }}
              />
              <div className="grid grid-cols-2 gap-8 mb-12">
                <FormField label="Section Label">
                  <input type="text" value={currentData.landing.audience.sectionLabel || ""} onChange={(e) => updateField('landing.audience.sectionLabel', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
                <FormField label="Section Title">
                  <input type="text" value={currentData.landing.audience.sectionTitle || ""} onChange={(e) => updateField('landing.audience.sectionTitle', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {currentData.landing.audience.items.map((item, idx) => (
                  <div key={idx} className="p-8 bg-white border border-slate-100 rounded-[2.5rem] relative">
                    <div className="flex justify-between mb-6">
                      <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-2xl">
                        <input type="text" value={item.icon || ""} onChange={(e) => updateItemInArray('landing.audience.items', idx, 'icon', e.target.value)} className="w-full bg-transparent text-center focus:outline-none" />
                      </div>
                    </div>
                    <FormField label="Title">
                      <input type="text" value={item.title || ""} onChange={(e) => updateItemInArray('landing.audience.items', idx, 'title', e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-slate-900 font-bold" />
                    </FormField>
                    <FormField label="Description">
                      <textarea value={item.description || ""} onChange={(e) => updateItemInArray('landing.audience.items', idx, 'description', e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-slate-500 font-medium h-24 resize-none" />
                    </FormField>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'cta' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <SectionTitle 
                title="Call To Action" 
                subtitle="Conversion section." 
                sectionKey="cta" 
                isVisible={currentData.landing.cta.visible}
                onToggle={() => updateField('landing.cta.visible', !currentData.landing.cta.visible)}
              />
              <FormField label="CTA Title">
                <input type="text" value={currentData.landing.cta.title || ""} onChange={(e) => updateField('landing.cta.title', e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 font-black text-2xl" />
              </FormField>
              <FormField label="Description">
                <textarea value={currentData.landing.cta.description || ""} onChange={(e) => updateField('landing.cta.description', e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-slate-500 font-medium h-32 resize-none" />
              </FormField>
              <FormField label="Button Text">
                <input type="text" value={currentData.landing.cta.buttonText || ""} onChange={(e) => updateField('landing.cta.buttonText', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold max-w-xs" />
              </FormField>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <SectionTitle title="Contact Page" subtitle="Public feedback strings." />
              <div className="grid grid-cols-2 gap-8 mb-12">
                <FormField label="Main Title">
                  <input type="text" value={currentData.contact.title || ""} onChange={(e) => updateField('contact.title', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
                <FormField label="Subtitle">
                  <input type="text" value={currentData.contact.subtitle || ""} onChange={(e) => updateField('contact.subtitle', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
                </FormField>
              </div>
              <div className="bg-slate-100 rounded-[2.5rem] p-10 space-y-6">
                 <div className="grid grid-cols-2 gap-6">
                    <FormField label="Name Field">
                       <input type="text" value={currentData.contact.form.nameLabel || ""} onChange={(e) => updateField('contact.form.nameLabel', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-5 py-3 font-bold" />
                    </FormField>
                    <FormField label="Email Field">
                       <input type="text" value={currentData.contact.form.emailLabel || ""} onChange={(e) => updateField('contact.form.emailLabel', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-5 py-3 font-bold" />
                    </FormField>
                    <FormField label="Submit Button">
                       <input type="text" value={currentData.contact.form.submitButton || ""} onChange={(e) => updateField('contact.form.submitButton', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-5 py-3 font-bold" />
                    </FormField>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'app' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <SectionTitle title="App Interface" subtitle="The scoring engine configuration." />
              <FormField label="Interface Title">
                <input type="text" value={currentData.app.title || ""} onChange={(e) => updateField('app.title', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
              </FormField>
              <FormField label="Engine Description">
                <textarea value={currentData.app.description || ""} onChange={(e) => updateField('app.description', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-500 font-medium h-32 resize-none" />
              </FormField>
              <FormField label="Back Button Text">
                <input type="text" value={currentData.app.backButton || ""} onChange={(e) => updateField('app.backButton', e.target.value)} className="w-full bg-white border border-slate-100 rounded-xl px-6 py-4 text-slate-900 font-bold" />
              </FormField>
            </div>
          )}

          {activeTab === 'footer' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <SectionTitle 
                title="Footer" 
                subtitle="Branding footer." 
                sectionKey="footer" 
                isVisible={currentData.landing.footer.visible}
                onToggle={() => updateField('landing.footer.visible', !currentData.landing.footer.visible)}
              />
              <FormField label="Brand Tagline">
                <input type="text" value={currentData.landing.footer.tagline || ""} onChange={(e) => updateField('landing.footer.tagline', e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 font-bold" />
              </FormField>
              <FormField label="Copyright Notice">
                <input type="text" value={currentData.landing.footer.copyright || ""} onChange={(e) => updateField('landing.footer.copyright', e.target.value)} className="w-full bg-white border border-slate-100 rounded-2xl px-6 py-4 text-slate-400 font-medium" />
              </FormField>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
