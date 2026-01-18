
import React, { useState } from 'react';
import { Language } from '../types';
import { geminiService } from '../services/geminiService';

interface BrainToolProps {
  lang: Language;
}

const BrainTool: React.FC<BrainToolProps> = ({ lang }) => {
  const isAR = lang === Language.AR;
  const [query, setQuery] = useState('');
  const [thoughtProcess, setThoughtProcess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleThink = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setThoughtProcess('');
    try {
      const res = await geminiService.generateWithThinking(query);
      setThoughtProcess(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 p-6">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <span>🧠</span> Nico Brain
      </h2>

      <div className="max-w-4xl mx-auto w-full flex flex-col flex-1">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl mb-8">
           <h3 className="text-lg font-bold mb-2">{isAR ? 'التفكير الاستراتيجي العميق' : 'Deep Strategic Thinking'}</h3>
           <p className="text-slate-400 text-sm mb-6">
             {isAR 
               ? 'استخدم قوة التفكير المتقدم لحل المشكلات المعقدة، تخطيط المشاريع، أو تحليل الأسواق.' 
               : 'Leverage advanced reasoning power for solving complex problems, planning projects, or market analysis.'}
           </p>

           <textarea
             value={query}
             onChange={(e) => setQuery(e.target.value)}
             className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-6 min-h-[150px] outline-none focus:ring-2 focus:ring-indigo-500 transition-all mb-6 text-lg"
             placeholder={isAR ? 'اطرح معضلة أو فكرة مشروع...' : 'Ask about a dilemma or project idea...'}
           />

           <button 
             onClick={handleThink}
             disabled={isLoading}
             className="w-full py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xl rounded-2xl shadow-xl shadow-indigo-600/30 hover:scale-[1.01] transition-all flex items-center justify-center gap-3"
           >
             {isLoading && <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
             {isLoading ? (isAR ? 'نيكو يفكر بعمق...' : 'Nico is thinking deeply...') : (isAR ? 'ابدأ التفكير' : 'Start Thinking')}
           </button>
        </div>

        {thoughtProcess && (
          <div className="flex-1 bg-slate-900 border border-slate-800 rounded-3xl p-8 overflow-y-auto animate-in fade-in duration-500">
             <div className="flex items-center gap-2 mb-6 text-indigo-400">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
                <span className="text-xs font-bold uppercase tracking-[0.2em]">{isAR ? 'خطة العمل المقترحة' : 'Proposed Action Plan'}</span>
             </div>
             <div className="prose prose-invert prose-indigo max-w-none leading-relaxed">
               {thoughtProcess}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrainTool;
