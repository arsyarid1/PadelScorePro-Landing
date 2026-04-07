
import React, { useState, useMemo } from 'react';
import { ContactMessage } from '../App';

interface ContactMessagesProps {
  messages: ContactMessage[];
  onUpdateMessages: (messages: ContactMessage[]) => void;
}

export const ContactMessages: React.FC<ContactMessagesProps> = ({ messages, onUpdateMessages }) => {
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Explicitly sort by date (newest first)
  const sortedMessages = useMemo(() => {
    return [...messages].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [messages]);

  // Filter messages based on search term
  const filteredMessages = useMemo(() => {
    return sortedMessages.filter(m => 
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.message.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [sortedMessages, searchTerm]);

  const toggleStatus = (id: string) => {
    const updated: ContactMessage[] = messages.map(m => 
      m.id === id ? { ...m, status: m.status === 'unread' ? 'read' : 'unread' } : m
    );
    onUpdateMessages(updated);
    if (selectedMessage?.id === id) {
      setSelectedMessage({ ...selectedMessage!, status: selectedMessage!.status === 'unread' ? 'read' : 'unread' });
    }
  };

  const deleteMessage = (id: string) => {
    if (window.confirm('Delete this user inquiry record?')) {
      const updated = messages.filter(m => m.id !== id);
      onUpdateMessages(updated);
      if (selectedMessage?.id === id) setSelectedMessage(null);
    }
  };

  const openMessage = (msg: ContactMessage) => {
    setSelectedMessage(msg);
    if (msg.status === 'unread') {
      const updated: ContactMessage[] = messages.map(m => 
        m.id === msg.id ? { ...m, status: 'read' } : m
      );
      onUpdateMessages(updated);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">User Feedback</h2>
          <p className="text-slate-500 font-medium mt-2 italic flex items-center gap-2 uppercase text-[10px] tracking-widest">
            <span className="w-2 h-2 rounded-full bg-blue-500" /> {messages.length} Submissions in Vault
          </p>
        </div>
        
        {!selectedMessage && messages.length > 0 && (
          <div className="relative">
            <input 
              type="text"
              placeholder="Filter feedback..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border border-slate-200 rounded-xl px-10 py-3 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-lime-accent/50 w-full sm:w-64 shadow-sm"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        )}

        {selectedMessage && (
          <button 
            onClick={() => setSelectedMessage(null)}
            className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-2 group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Return to Feedback List
          </button>
        )}
      </div>

      {selectedMessage ? (
        <div className="animate-in zoom-in-95 duration-300">
          <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border border-slate-100 relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-2 ${selectedMessage.status === 'unread' ? 'bg-lime-accent' : 'bg-slate-200'}`} />
            
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-slate-900 text-lime-accent rounded-2xl flex items-center justify-center font-black text-xl shadow-xl transform rotate-3">
                  {selectedMessage.name[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 italic uppercase tracking-tighter leading-none mb-2">{selectedMessage.name}</h3>
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    {selectedMessage.email}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => deleteMessage(selectedMessage.id)}
                  className="px-6 py-3 bg-red-50 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
                >
                  Delete Record
                </button>
                <div className="px-6 py-3 bg-slate-50 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-100">
                  {selectedMessage.date}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-[2.5rem] p-10 md:p-14 border border-slate-100">
              <div className="text-xs font-black text-slate-300 uppercase tracking-widest mb-6 flex items-center gap-2">
                 <span className="w-4 h-px bg-slate-200" /> Read-Only Message
              </div>
              <div className="text-slate-700 text-lg md:text-xl font-medium leading-relaxed whitespace-pre-wrap select-text">
                {selectedMessage.message}
              </div>
            </div>
            
            <div className="mt-12 flex justify-center">
               <a 
                 href={`mailto:${selectedMessage.email}?subject=Re: PadelScore Pro Feedback`}
                 className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-black text-lg hover:bg-slate-800 transition-all shadow-xl active:scale-95 flex items-center gap-4 uppercase tracking-widest"
               >
                 <svg className="w-6 h-6 text-lime-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                 Compose Reply
               </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
          {/* Table-style grid header */}
          <div className="hidden lg:grid grid-cols-[1.5fr,2fr,1.2fr,120px] gap-4 p-6 bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            <div>Sender Information</div>
            <div>Feedback Content</div>
            <div>Submitted On</div>
            <div className="text-right">Actions</div>
          </div>

          <div className="divide-y divide-slate-50">
            {filteredMessages.map((msg) => (
              <div 
                key={msg.id} 
                onClick={() => openMessage(msg)}
                className={`grid grid-cols-1 lg:grid-cols-[1.5fr,2fr,1.2fr,120px] gap-4 p-6 lg:items-center group cursor-pointer transition-all hover:bg-slate-50/50 ${msg.status === 'unread' ? 'bg-lime-accent/5' : ''}`}
              >
                {/* Sender Info */}
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs relative shrink-0 transition-all duration-500 ${msg.status === 'unread' ? 'bg-lime-accent text-slate-900 shadow-md rotate-3' : 'bg-slate-100 text-slate-400'}`}>
                    {msg.name[0].toUpperCase()}
                    {msg.status === 'unread' && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div className="overflow-hidden">
                    <h4 className={`font-black text-slate-900 text-sm tracking-tight truncate uppercase ${msg.status === 'unread' ? 'italic' : ''}`}>
                      {msg.name}
                    </h4>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest truncate">{msg.email}</p>
                  </div>
                </div>

                {/* Message Excerpt */}
                <div className="overflow-hidden">
                  <p className={`text-slate-500 text-xs truncate max-w-md ${msg.status === 'unread' ? 'font-bold text-slate-700' : 'font-medium'}`}>
                    {msg.message}
                  </p>
                </div>

                {/* Date */}
                <div className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                  {msg.date}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleStatus(msg.id); }}
                    className={`p-2 rounded-lg transition-all ${msg.status === 'unread' ? 'bg-lime-accent text-slate-900 shadow-sm' : 'bg-white border border-slate-100 text-slate-300 hover:text-slate-900'}`}
                    title={msg.status === 'unread' ? 'Mark read' : 'Mark unread'}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }}
                    className="p-2 bg-white border border-slate-100 text-slate-300 rounded-lg hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all"
                    title="Delete record"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            ))}

            {filteredMessages.length === 0 && (
              <div className="py-32 text-center bg-slate-50/30">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl shadow-sm">
                  {searchTerm ? '🔍' : '📭'}
                </div>
                <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] italic">
                  {searchTerm ? `No matches found for "${searchTerm}"` : 'No feedback submissions recorded'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
