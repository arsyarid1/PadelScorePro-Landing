
import React, { useState } from 'react';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simple V1 Authentication: Plain string comparison
    // Credentials: arsya / arsya21
    setTimeout(() => {
      const cleanUsername = username.trim();
      const cleanPassword = password.trim();

      if (cleanUsername === 'arsya' && cleanPassword === 'arsya21') {
        onLoginSuccess();
      } else {
        setError('Invalid credentials. Please try again.');
        setIsLoading(false);
      }
    }, 600); // Small delay for UX feel
  };

  return (
    <div className="min-h-screen padel-gradient flex items-center justify-center px-4 py-12 admin-theme">
      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="bg-white rounded-[3.5rem] p-10 md:p-14 shadow-2xl relative overflow-hidden border border-white/20">
          <div className="absolute top-0 left-0 w-full h-2 bg-lime-accent" />
          
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-slate-900 text-lime-accent rounded-[2rem] flex items-center justify-center font-black text-3xl mx-auto mb-6 shadow-xl">
              P
            </div>
            <h1 className="text-3xl font-black text-slate-900 italic uppercase tracking-tighter leading-tight">Admin Login</h1>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mt-3">V1 Simple Authentication</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Username</label>
              <input 
                type="text" 
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-lime-accent/50 transition-all placeholder:text-slate-300"
                placeholder="Username"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 pr-16 text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-lime-accent/50 transition-all placeholder:text-slate-300"
                  placeholder="Password"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 transition-colors p-1"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88L5.99 5.99m7.532 7.532l3.89 3.89m-1.341-1.341A8.96 8.96 0 0018.457 12c-1.275-4.057-5.065-7-9.542-7a9.907 9.907 0 00-1.505.115" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 text-red-600 text-[11px] font-bold rounded-2xl flex items-center gap-3 border border-red-100 animate-in fade-in zoom-in-95">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-30 shadow-xl shadow-slate-900/10 flex items-center justify-center group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-4 border-lime-accent border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  Login to CMS
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </>
              )}
            </button>
          </form>

          <button 
            onClick={onCancel}
            className="w-full mt-8 py-2 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-slate-900 transition-colors"
          >
            Cancel and Return Home
          </button>
        </div>
      </div>
    </div>
  );
};
