
import React, { useState } from 'react';
import { Language } from '../types';
import { geminiService } from '../services/geminiService';

interface DesignToolProps {
  lang: Language;
}

const DesignTool: React.FC<DesignToolProps> = ({ lang }) => {
  const isAR = lang === Language.AR;
  const [prompt, setPrompt] = useState('');
  const [type, setType] = useState<'image' | 'video'>('image');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setResult(null);
    setStatus(isAR ? 'جاري البدء...' : 'Initializing...');

    try {
      if (type === 'image') {
        setStatus(isAR ? 'جاري توليد الصورة...' : 'Generating image...');
        const url = await geminiService.generateImage(prompt, aspectRatio);
        setResult(url);
      } else {
        setStatus(isAR ? 'جاري معالجة الفيديو (قد يستغرق دقائق)...' : 'Processing video (may take minutes)...');
        const url = await geminiService.generateVideo(prompt, aspectRatio);
        setResult(url);
      }
    } catch (e) {
      console.error(e);
      alert(isAR ? 'حدث خطأ أثناء التوليد' : 'Generation error occurred');
    } finally {
      setIsLoading(false);
      setStatus('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 p-6">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <span>🎨</span> {isAR ? 'Nico Design - توليد الوسائط' : 'Nico Design - Media Generation'}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 overflow-y-auto">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
            <label className="block text-sm font-bold mb-3 text-slate-300">{isAR ? 'نوع المحتوى' : 'Content Type'}</label>
            <div className="grid grid-cols-2 gap-2 mb-6">
              <button 
                onClick={() => setType('image')}
                className={`py-3 rounded-xl border transition-all ${type === 'image' ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
              >
                {isAR ? 'صورة' : 'Image'}
              </button>
              <button 
                onClick={() => setType('video')}
                className={`py-3 rounded-xl border transition-all ${type === 'video' ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
              >
                {isAR ? 'فيديو' : 'Video'}
              </button>
            </div>

            <label className="block text-sm font-bold mb-3 text-slate-300">{isAR ? 'الوصف (Prompt)' : 'Description (Prompt)'}</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-4 min-h-[120px] outline-none focus:ring-2 focus:ring-indigo-500 transition-all mb-6"
              placeholder={isAR ? 'صف ما تريد توليده بالتفصيل...' : 'Describe what you want to generate in detail...'}
            />

            <label className="block text-sm font-bold mb-3 text-slate-300">{isAR ? 'نسبة العرض' : 'Aspect Ratio'}</label>
            <select 
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none mb-8"
            >
              <option value="1:1">1:1 Square</option>
              <option value="16:9">16:9 Cinematic</option>
              <option value="9:16">9:16 Mobile</option>
              <option value="4:3">4:3 Desktop</option>
            </select>

            <button 
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
                isLoading ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-600/20 hover:scale-[1.02]'
              }`}
            >
              {isLoading && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
              {isLoading ? (isAR ? 'جاري المعالجة...' : 'Processing...') : (isAR ? 'توليد' : 'Generate')}
            </button>
            {status && <div className="mt-4 text-xs text-center text-indigo-400 animate-pulse">{status}</div>}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl h-full min-h-[400px] flex items-center justify-center relative overflow-hidden group shadow-2xl">
            {result ? (
              type === 'image' ? (
                <img src={result} alt="Generated" className="w-full h-full object-contain p-4" />
              ) : (
                <video src={result} controls autoPlay loop className="w-full h-full object-contain" />
              )
            ) : (
              <div className="text-center p-12">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center text-4xl mb-6 mx-auto opacity-30 group-hover:opacity-50 transition-opacity">
                  {type === 'image' ? '🖼️' : '🎬'}
                </div>
                <p className="text-slate-500 font-medium">{isAR ? 'سيظهر المحتوى هنا بعد التوليد' : 'Content will appear here after generation'}</p>
              </div>
            )}
            
            {isLoading && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center">
                 <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-6"></div>
                 <p className="text-indigo-400 font-bold">{status}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignTool;
