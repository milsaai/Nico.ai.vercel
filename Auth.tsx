
import React, { useState } from 'react';
import { Language, User } from '../types';

interface AuthProps {
  lang: Language;
  onLogin: (user: User) => void;
  onBack: () => void;
}

const Auth: React.FC<AuthProps> = ({ lang, onLogin, onBack }) => {
  const isAR = lang === Language.AR;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: 'mock-user',
      name: email.split('@')[0],
      email: email,
      plan: 'free'
    });
  };

  const handleOAuth = (provider: string) => {
    onLogin({
      id: `mock-${provider}`,
      name: `${provider} User`,
      email: `${provider}@example.com`,
      plan: 'free'
    });
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center p-6">
      <div className="w-full max-w-md p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl">
        <button onClick={onBack} className="text-slate-500 hover:text-white mb-6 text-sm flex items-center gap-2">
           {isAR ? '← العودة' : '← Back'}
        </button>
        
        <h2 className="text-3xl font-bold mb-2">{isAR ? 'تسجيل الدخول' : 'Sign In'}</h2>
        <p className="text-slate-400 mb-8">{isAR ? 'مرحباً بك في Nico AI' : 'Welcome to Nico AI'}</p>

        <form onSubmit={handleEmailLogin} className="space-y-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">{isAR ? 'البريد الإلكتروني' : 'Email'}</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="name@company.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">{isAR ? 'كلمة المرور' : 'Password'}</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="••••••••"
            />
          </div>
          <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20">
            {isAR ? 'دخول' : 'Sign In'}
          </button>
        </form>

        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-900 px-2 text-slate-500">{isAR ? 'أو عبر' : 'Or continue with'}</span></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => handleOAuth('google')} className="flex items-center justify-center gap-2 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all">
             <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="Google" />
             <span className="text-sm font-medium">Google</span>
          </button>
          <button onClick={() => handleOAuth('github')} className="flex items-center justify-center gap-2 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all">
             <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" className="w-5 h-5 invert" alt="GitHub" />
             <span className="text-sm font-medium">GitHub</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
