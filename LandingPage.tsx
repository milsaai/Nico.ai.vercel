
import React from 'react';
import { Language } from '../types';

interface LandingPageProps {
  lang: Language;
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ lang, onGetStarted }) => {
  const isAR = lang === Language.AR;

  const features = [
    {
      title: isAR ? "Nico Write – الكتابة الذكية" : "Nico Write – Smart Writing",
      desc: isAR ? "أداة متقدمة لإنشاء المحتوى النصي بجميع أنواعه." : "Advanced tool for generating all types of text content.",
      icon: "✍️"
    },
    {
      title: isAR ? "Nico Design – التصميم الذكي" : "Nico Design – Smart Design",
      desc: isAR ? "إنشاء صور وتصاميم عصرية وجذابة تلقائيًا." : "Automatically create modern and attractive images and designs.",
      icon: "🎨"
    },
    {
      title: isAR ? "Nico Code – المساعد البرمجي" : "Nico Code – Coding Assistant",
      desc: isAR ? "كتابة وفهم وتحسين الأكواد البرمجية بدقة." : "Write, understand, and optimize code with precision.",
      icon: "💻"
    },
    {
      title: isAR ? "Nico Web Builder – بناء المواقع" : "Nico Web Builder – Site Generation",
      desc: isAR ? "حوّل فكرتك إلى موقع إلكتروني كامل خلال ثوانٍ." : "Turn your idea into a complete website in seconds.",
      icon: "🌐"
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/10 blur-[120px] rounded-full -z-10" />
      
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 md:py-32 flex flex-col items-center text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="block">{isAR ? 'Nico AI المساعد الرقمي الذكي' : 'Nico AI: Your Smart Assistant'}</span>
          <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            {isAR ? 'فكر بذكاء، ابنِ بسرعة' : 'Think Smart. Build Faster.'}
          </span>
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
          {isAR 
            ? 'منصة ذكاء اصطناعي احترافية مصممة لتكون مساعدك الشامل في عالم المحتوى، التصميم، البرمجة، وبناء المواقع.' 
            : 'A professional AI platform designed to be your comprehensive assistant in content creation, design, coding, and web building.'}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onGetStarted}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-lg font-bold rounded-xl transition-all shadow-xl shadow-indigo-600/30 hover:scale-105"
          >
            {isAR ? 'ابدأ الاستخدام مجاناً' : 'Get Started for Free'}
          </button>
          <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white text-lg font-bold rounded-xl transition-all border border-slate-700">
            {isAR ? 'استكشف الميزات' : 'Explore Features'}
          </button>
        </div>

        <div className="mt-20 w-full max-w-5xl rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur shadow-2xl overflow-hidden aspect-video group">
           <img src="https://picsum.photos/1200/800?grayscale" alt="Nico AI Dashboard" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
              </div>
           </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="bg-slate-900/30 py-24 border-y border-slate-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{isAR ? 'أدوات Nico AI الذكية' : 'Nico AI Smart Tools'}</h2>
            <p className="text-slate-400">{isAR ? 'كل ما تحتاجه للإبداع في مكان واحد' : 'Everything you need to create in one place'}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-800/40 border border-slate-700 hover:border-indigo-500/50 transition-all hover:bg-slate-800/60 group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section (Simple) */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">{isAR ? 'خطط بسيطة ومرنة' : 'Simple & Flexible Plans'}</h2>
          <div className="max-w-md mx-auto p-10 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-indigo-500/30 shadow-2xl relative">
            <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1 bg-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest text-white shadow-lg">
              {isAR ? 'الأكثر شيوعاً' : 'Most Popular'}
            </div>
            <h3 className="text-2xl font-bold mb-2">{isAR ? 'الخطة المجانية' : 'Free Plan'}</h3>
            <div className="text-5xl font-black my-8">$0 <span className="text-lg text-slate-500 font-normal">/ {isAR ? 'للأبد' : 'forever'}</span></div>
            <ul className="text-slate-300 text-left space-y-4 mb-10">
              <li className="flex items-center gap-3">
                <span className="text-green-500">✓</span> {isAR ? 'جميع أدوات الذكاء الاصطناعي الأساسية' : 'All basic AI tools'}
              </li>
              <li className="flex items-center gap-3">
                <span className="text-green-500">✓</span> {isAR ? 'توليد حتى 50 طلب يومياً' : 'Up to 50 requests daily'}
              </li>
              <li className="flex items-center gap-3 text-slate-500">
                <span className="text-slate-600">✗</span> {isAR ? 'دعم فني متميز' : 'Priority support'}
              </li>
            </ul>
            <button 
              onClick={onGetStarted}
              className="w-full py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors shadow-lg"
            >
              {isAR ? 'ابدأ الآن مجاناً' : 'Join Now for Free'}
            </button>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© 2024 Nico AI. {isAR ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
      </footer>
    </div>
  );
};

export default LandingPage;
