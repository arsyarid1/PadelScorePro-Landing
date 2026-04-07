
import React, { useState } from 'react';
import { AdminDashboard } from './AdminDashboard';
import { ContactMessages } from './ContactMessages';
import { CMSView } from './CMSView';
import { ContentSchema, Locale } from '../cms/content';
import { ContactMessage } from '../App';

interface AdminPanelProps {
  allContent: Record<Locale, ContentSchema>;
  onUpdateContent: (data: Record<Locale, ContentSchema>) => void;
  onLogout: () => void;
  contactMessages: ContactMessage[];
  onUpdateMessages: (messages: ContactMessage[]) => void;
}

type AdminTab = 'dashboard' | 'cms' | 'feedback';

export const AdminPanel: React.FC<AdminPanelProps> = ({ allContent, onUpdateContent, onLogout, contactMessages, onUpdateMessages }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '⚡' },
    { id: 'cms', label: 'Landing CMS', icon: '🧩' },
    { id: 'feedback', label: 'User Feedback', icon: '📩' },
  ];

  const unreadCount = contactMessages.filter(m => m.status === 'unread').length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row admin-theme">
      {/* Persistent Admin Sidebar */}
      <aside className="w-full md:w-80 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 overflow-hidden z-50">
        <div className="p-10 border-b border-slate-800">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-lime-accent rounded-xl flex items-center justify-center text-slate-900 font-black text-xl">P</div>
            <h1 className="text-2xl font-black text-white italic tracking-tighter uppercase">Admin</h1>
          </div>
          <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Management Console</p>
        </div>

        <nav className="flex-grow p-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AdminTab)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all border relative ${
                activeTab === item.id 
                  ? 'bg-white text-slate-950 border-white shadow-xl scale-[1.02]' 
                  : 'text-slate-500 border-transparent hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-xl opacity-70">{item.icon}</span>
              {item.label}
              {item.id === 'feedback' && unreadCount > 0 && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 bg-lime-accent text-slate-900 rounded-full flex items-center justify-center text-[10px] font-black">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-slate-800">
          <button 
            onClick={onLogout}
            className="w-full py-4 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout Session
          </button>
        </div>
      </aside>

      {/* Admin Content Area */}
      <main className="flex-grow bg-slate-50 overflow-y-auto min-h-screen">
        {activeTab === 'cms' ? (
          <CMSView 
            allContent={allContent} 
            onUpdate={onUpdateContent} 
            onClose={() => setActiveTab('dashboard')} 
          />
        ) : (
          <div className="p-12 md:p-20 max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <AdminDashboard />}
            {activeTab === 'feedback' && (
              <ContactMessages 
                messages={contactMessages} 
                onUpdateMessages={onUpdateMessages}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
};