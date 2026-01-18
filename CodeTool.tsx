
import React, { useState } from 'react';
import { Language } from '../types';
import { geminiService } from '../services/geminiService';

interface CodeToolProps {
  lang: Language;
}

const CodeTool: React.FC<CodeToolProps> = ({ lang }) => {
  const isAR = lang === Language.AR;
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const res = await geminiService.generateCode(prompt);
      setCode(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950">
      <div className="p-6 border-b border-slate-800 flex items-center justify-between">
         <h2 className="text-2xl font-bold flex items-center gap-3">
          <span>💻</span> Nico Code
         </h2>
         <div className="flex gap-2">
           <button onClick={() => setPrompt('Fix bugs in this code: ')} className="text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg hover:bg-slate-800">{isAR ? 'إصلاح الأخطاء' : 'Fix Bugs'}</button>
           <button onClick={() => setPrompt('Optimize this code: ')} className="text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg hover:bg-slate-800">{isAR ? 'تحسين الأداء' : 'Optimize'}</button>
           <button onClick={() => setPrompt('Explain this code step-by-step: ')} className="text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg hover:bg-slate-800">{isAR ? 'شرح الكود' : 'Explain'}</button>
         </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
        <div className="p-6 flex flex-col border-r border-slate-800">
           <label className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">{isAR ? 'المدخلات' : 'Input'}</label>
           <textarea
             value={prompt}
             onChange={(e) => setPrompt(e.target.value)}
             className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-6 font-mono text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none shadow-inner"
             placeholder={isAR ? 'اكتب فكرتك البرمجية أو الصق الكود هنا...' : 'Write your coding idea or paste code here...'}
           />
           <button 
             onClick={handleGenerate}
             disabled={isLoading}
             className="mt-6 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-indigo-600/20"
           >
             {isLoading ? (isAR ? 'جاري المعالجة...' : 'Processing...') : (isAR ? 'تنفيذ الأمر' : 'Run Task')}
           </button>
        </div>

        <div className="p-6 flex flex-col bg-slate-900/30">
          <div className="flex items-center justify-between mb-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{isAR ? 'النتيجة البرمجية' : 'Code Output'}</label>
            <button 
              onClick={() => navigator.clipboard.writeText(code)}
              className="text-xs text-indigo-400 hover:text-indigo-300"
            >
              {isAR ? 'نسخ الكود' : 'Copy Code'}
            </button>
          </div>
          <div className="flex-1 overflow-auto rounded-2xl bg-[#1e1e1e] p-6 font-mono text-sm relative group">
             <pre className="text-indigo-300 whitespace-pre-wrap">{code || (isAR ? '// سيظهر الكود هنا...' : '// Your code will appear here...')}</pre>
             {isLoading && (
               <div className="absolute inset-0 bg-slate-950/50 flex items-center justify-center backdrop-blur-[1px]">
                 <div className="w-8 h-8 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeTool;
