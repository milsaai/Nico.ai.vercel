
import React from 'react';
import { Language, User } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  user: User | null;
  onLogout: () => void;
  setView: (v: 'landing' | 'auth' | 'dashboard') => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, user, onLogout, setView, currentView }) => {
  const isAR = lang === Language.AR;

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('landing')}>
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20">
          N
        </div>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          Nico AI
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setLang(isAR ? Language.EN : Language.AR)}
          className="px-3 py-1.5 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700"
        >
          {isAR ? 'English' : 'العربية'}
        </button>

        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-semibold text-white">{user.name}</span>
              <span className="text-xs text-slate-400 capitalize">{user.plan} Plan</span>
            </div>
            <button 
              onClick={onLogout}
              className="px-4 py-2 text-sm bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg transition-all"
            >
              {isAR ? 'تسجيل الخروج' : 'Logout'}
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setView('auth')}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-all shadow-lg shadow-indigo-600/20"
          >
            {isAR ? 'ابدأ الآن' : 'Get Started'}
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
