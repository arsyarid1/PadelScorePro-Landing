
import React, { useState, useEffect, useCallback } from 'react';
import { ContactViewSchema } from '../cms/content';

interface ContactViewProps {
  content: ContactViewSchema;
  onBack: () => void;
  logoBadge: string;
  onSubmit: (submission: { name: string; email: string; message: string }) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ content, onBack, logoBadge, onSubmit }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Captcha State
  const [captcha, setCaptcha] = useState({ a: 0, b: 0, result: 0 });
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [showCaptchaError, setShowCaptchaError] = useState(false);

  const generateCaptcha = useCallback(() => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    setCaptcha({ a, b, result: a + b });
    setCaptchaAnswer('');
    setShowCaptchaError(false);
  }, []);

  useEffect(() => {
    generateCaptcha();
  }, [generateCaptcha]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowCaptchaError(false);

    // Verify Captcha
    if (parseInt(captchaAnswer) !== captcha.result) {
      setShowCaptchaError(true);
      return;
    }

    setIsSubmitting(true);
    
    // Process submission
    onSubmit({
      name: formData.name,
      email: formData.email,
      message: formData.message
    });

    // Simulate API delay for UX
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  if (isSubmitted) {
    return (
      <div className="pt-40 pb-20 px-4 text-center max-w-2xl mx-auto min-h-[80vh] flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-700">
        <div className="w-24 h-24 bg-lime-accent text-slate-900 rounded-[2.5rem] flex items-center justify-center text-4xl mb-10 shadow-2xl rotate-6">
          🎾
        </div>
        <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 italic uppercase tracking-tighter leading-none">
          {content.form.successTitle}
        </h2>
        <p className="text-slate-500 font-bold mb-12 text-lg leading-relaxed max-w-md">
          {content.form.successMessage}
        </p>
        <button 
          onClick={onBack}
          className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl active:scale-95"
        >
          {content.form.backButton}
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 md:pt-48 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">
        <div className="lg:w-5/12 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="w-16 h-16 bg-slate-900 text-lime-accent rounded-2xl flex items-center justify-center font-black text-3xl mb-12 shadow-xl transform -rotate-2">
            {logoBadge}
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-10 leading-[0.85] tracking-tighter italic uppercase">
            {content.title}
          </h1>
          <p className="text-slate-500 text-xl font-bold max-w-sm leading-snug">
            {content.subtitle}
          </p>
          
          <div className="mt-16 hidden lg:block">
            <div className="flex items-center gap-4 text-slate-300 font-black text-[10px] uppercase tracking-[0.3em]">
              <span className="w-12 h-px bg-slate-200" />
              Direct Communication
            </div>
          </div>
        </div>

        <div className="w-full lg:w-7/12 animate-in fade-in slide-in-from-right-8 duration-1000">
          <form onSubmit={handleSubmit} className="bg-white rounded-[4rem] p-10 md:p-16 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-slate-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-lime-accent/10 rounded-full translate-x-16 -translate-y-16 blur-3xl" />
            
            <div className="space-y-10 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">
                    {content.form.nameLabel}
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-8 py-5 text-slate-900 font-bold focus:outline-none focus:border-lime-accent focus:bg-white transition-all placeholder:text-slate-300"
                    placeholder="E.g. Arturo Coello"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">
                    {content.form.emailLabel}
                  </label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-8 py-5 text-slate-900 font-bold focus:outline-none focus:border-lime-accent focus:bg-white transition-all placeholder:text-slate-300"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">
                  {content.form.messageLabel}
                </label>
                <textarea 
                  required
                  rows={6}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-50 border-2 border-slate-50 rounded-[2.5rem] px-8 py-6 text-slate-900 font-bold focus:outline-none focus:border-lime-accent focus:bg-white transition-all resize-none placeholder:text-slate-300"
                  placeholder={content.form.messagePlaceholder}
                />
              </div>

              <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                      {content.form.captchaLabel}
                    </label>
                    <div className="text-2xl font-black text-slate-900 italic tracking-tighter">
                      {captcha.a} + {captcha.b} = ?
                    </div>
                  </div>
                  <input 
                    type="number"
                    required
                    value={captchaAnswer}
                    onChange={e => setCaptchaAnswer(e.target.value)}
                    className="w-full md:w-32 bg-white border-2 border-transparent rounded-2xl px-6 py-4 text-slate-900 font-black text-xl focus:outline-none focus:border-lime-accent transition-all text-center"
                    placeholder="?"
                  />
                </div>
                {showCaptchaError && (
                  <p className="text-red-500 text-[10px] font-black uppercase tracking-widest animate-pulse">
                    {content.form.captchaError}
                  </p>
                )}
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-900 text-white py-8 rounded-[2.5rem] font-black text-2xl uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-[0.97] shadow-2xl disabled:opacity-50 flex items-center justify-center gap-4 group"
                >
                  {isSubmitting ? (
                    <div className="w-8 h-8 border-4 border-lime-accent border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      {content.form.submitButton}
                      <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
          
          <div className="mt-12 flex justify-center lg:justify-end">
            <button 
              onClick={onBack}
              className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-2"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
