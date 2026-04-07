
import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { LandingView } from './components/LandingView';
import { AppView } from './components/AppView';
import { AdminPanel } from './components/AdminPanel';
import { LoginPage } from './components/LoginPage';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { CONTENT, Locale, ContentSchema } from './cms/content';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  status: 'unread' | 'read';
}

const STORAGE_KEY = 'ps_cms_content_v1';

const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>('en');
  const [activeView, setActiveView] = useState<'landing' | 'app' | 'admin' | 'login' | 'contact'>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  
  // Initialize state from local storage or defaults
  const [allContent, setAllContent] = useState<Record<Locale, ContentSchema>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return CONTENT;
      }
    }
    return CONTENT;
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  const currentContent = allContent[locale];

  const safeNavigate = (view: typeof activeView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const authStatus = sessionStorage.getItem('ps_admin_auth');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }

    const path = window.location.pathname;
    if (path.includes('/admin')) {
      if (authStatus === 'true') {
        setActiveView('admin');
      } else {
        setActiveView('login');
      }
    } else if (path.includes('/app')) {
      setActiveView('app');
    } else if (path.includes('/contact')) {
      setActiveView('contact');
    }

    const savedMessages = localStorage.getItem('ps_contact_messages');
    if (savedMessages) {
      try {
        setContactMessages(JSON.parse(savedMessages));
      } catch (e) {
        console.error("Failed to load messages", e);
      }
    }

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleLanguage = () => {
    setLocale(prev => prev === 'en' ? 'id' : 'en');
  };

  const navigateToSection = (href: string) => {
    if (href === '#contact') {
      safeNavigate('contact');
      return;
    }

    if (activeView !== 'landing') {
      setActiveView('landing');
    }

    setTimeout(() => {
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (href === '#' || href === '') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 0);
  };

  const openApp = () => {
    safeNavigate('app');
  };

  const handleAdminRequest = () => {
    if (isAuthenticated) {
      safeNavigate('admin');
    } else {
      safeNavigate('login');
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem('ps_admin_auth', 'true');
    safeNavigate('admin');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('ps_admin_auth');
    safeNavigate('landing');
  };

  const handleUpdateContent = (updatedData: Record<Locale, ContentSchema>) => {
    setAllContent(updatedData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  };

  const sanitize = (str: string) => {
    if (!str) return '';
    return str.replace(/<[^>]*>?/gm, '').trim();
  };

  const storageService = {
    saveMessage: (submission: { name: string; email: string; message: string }) => {
      const newMessage: ContactMessage = {
        id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15),
        name: sanitize(submission.name),
        email: sanitize(submission.email),
        message: sanitize(submission.message),
        date: new Date().toLocaleString(),
        status: 'unread'
      };
      
      const updatedMessages = [newMessage, ...contactMessages];
      setContactMessages(updatedMessages);
      localStorage.setItem('ps_contact_messages', JSON.stringify(updatedMessages));
      return newMessage;
    },
    updateMessages: (updated: ContactMessage[]) => {
      setContactMessages(updated);
      localStorage.setItem('ps_contact_messages', JSON.stringify(updated));
    }
  };

  const handleNewContactSubmission = (submission: { name: string; email: string; message: string }) => {
    storageService.saveMessage(submission);
  };

  if (activeView === 'login') {
    return (
      <LoginPage 
        onLoginSuccess={handleLoginSuccess} 
        onCancel={() => safeNavigate('landing')} 
      />
    );
  }

  if (activeView === 'admin' && isAuthenticated) {
    return (
      <AdminPanel 
        allContent={allContent} 
        onUpdateContent={handleUpdateContent} 
        onLogout={handleLogout}
        contactMessages={contactMessages}
        onUpdateMessages={storageService.updateMessages}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-lime-200 selection:text-slate-900 transition-opacity duration-500">
      <Navbar 
        content={currentContent.navigation} 
        currentLocale={locale} 
        onToggleLanguage={toggleLanguage}
        onNavigate={navigateToSection}
        onOpenApp={openApp}
        showLanguageToggle={currentContent.landing.footer.showLanguageToggle}
      />
      
      <main className="flex-grow">
        {activeView === 'landing' && (
          <LandingView 
            content={currentContent.landing} 
            appContent={currentContent.app} 
          />
        )}
        
        {activeView === 'app' && (
          <AppView 
            content={currentContent.app} 
            onBack={() => safeNavigate('landing')}
            logoBadge={currentContent.navigation.logoBadge}
          />
        )}

        {activeView === 'contact' && (
          <ContactView 
            content={currentContent.contact} 
            onBack={() => safeNavigate('landing')}
            logoBadge={currentContent.navigation.logoBadge}
            onSubmit={handleNewContactSubmission}
          />
        )}
      </main>

      {activeView !== 'admin' && (
        <Footer 
          content={currentContent.landing.footer} 
          logoText={currentContent.navigation.logo} 
          onNavigate={navigateToSection}
          onOpenCMS={handleAdminRequest}
          currentLocale={locale}
          onToggleLanguage={toggleLanguage}
        />
      )}

      {activeView === 'landing' && (
        <button 
          aria-label={currentContent.navigation.cta}
          onClick={openApp}
          className="md:hidden fixed bottom-10 right-6 z-40 bg-lime-accent text-slate-900 p-5 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.2)] active:scale-90 transition-transform flex items-center gap-2 font-bold ring-4 ring-white"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      )}

      <div className="fixed bottom-0 left-0 right-0 h-1 bg-slate-200 z-50 overflow-hidden">
        <div 
          className="h-full bg-lime-accent transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </div>
  );
};

export default App;
