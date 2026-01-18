
import React, { useState, useEffect, useRef } from 'react';
import { Language, ChatMessage } from '../types';
import { geminiService } from '../services/geminiService';

interface ChatInterfaceProps {
  lang: Language;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ lang }) => {
  const isAR = lang === Language.AR;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load local history
    const saved = localStorage.getItem('nico_chat_history');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([{
        id: 'welcome',
        role: 'assistant',
        content: isAR ? 'مرحباً! أنا نيكو الذكي، كيف يمكنني مساعدتك اليوم؟' : 'Hello! I am Smart Nico, how can I help you today?',
        timestamp: Date.now()
      }]);
    }
  }, [isAR]);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('nico_chat_history', JSON.stringify(messages));
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await geminiService.generateText(input, "You are Smart Nico, a friendly and extremely capable AI digital assistant. Provide concise, helpful, and creative answers.");
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      const errMsg: ChatMessage = {
        id: 'err',
        role: 'assistant',
        content: isAR ? 'عذراً، حدث خطأ في معالجة طلبك.' : 'Sorry, an error occurred processing your request.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/40 flex items-center justify-between">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <span className="text-2xl">💬</span>
          {isAR ? 'نيكو الذكي' : 'Smart Nico Chat'}
        </h2>
        <button 
          onClick={() => {
            setMessages([]);
            localStorage.removeItem('nico_chat_history');
          }}
          className="text-xs text-slate-500 hover:text-red-400 transition-colors"
        >
          {isAR ? 'مسح السجل' : 'Clear History'}
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}>
            <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-sm ${
              m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
            }`}>
              <div className="text-xs opacity-50 mb-1 font-medium">{m.role === 'user' ? (isAR ? 'أنت' : 'You') : (isAR ? 'نيكو' : 'Nico')}</div>
              <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap leading-relaxed">
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 rounded-tl-none animate-pulse">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-800 bg-slate-900/40">
        <div className="max-w-4xl mx-auto relative group">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={isAR ? 'اكتب رسالتك هنا...' : 'Type your message here...'}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 pr-16 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all resize-none min-h-[56px] max-h-32"
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`absolute right-2 top-2 p-2 rounded-lg transition-all ${
              !input.trim() || isLoading ? 'bg-slate-700 text-slate-500' : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/20'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
