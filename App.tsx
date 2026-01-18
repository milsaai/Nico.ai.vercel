
import React, { useState, useEffect } from 'react';
import { Language, User, ToolType } from './types';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.AR);
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'landing' | 'auth' | 'dashboard'>('landing');
  const [activeTool, setActiveTool] = useState<ToolType>(ToolType.CHAT);

  useEffect(() => {
    const storedUser = localStorage.getItem('nico_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setView('dashboard');
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    setView('dashboard');
    localStorage.setItem('nico_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
    localStorage.removeItem('nico_user');
  };

  return (
    <div className={`min-h-screen ${lang === Language.AR ? 'rtl' : 'ltr'}`}>
      <Navbar 
        lang={lang} 
        setLang={setLang} 
        user={user} 
        onLogout={handleLogout} 
        setView={setView}
        currentView={view}
      />
      
      <main className="transition-all duration-300">
        {view === 'landing' && (
          <LandingPage lang={lang} onGetStarted={() => setView('auth')} />
        )}
        
        {view === 'auth' && (
          <Auth lang={lang} onLogin={handleLogin} onBack={() => setView('landing')} />
        )}
        
        {view === 'dashboard' && user && (
          <Dashboard 
            lang={lang} 
            user={user} 
            activeTool={activeTool} 
            setActiveTool={setActiveTool} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
