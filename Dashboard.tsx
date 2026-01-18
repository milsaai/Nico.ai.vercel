
import React, { useState } from 'react';
import { Language, User, ToolType } from '../types';
import ChatInterface from './ChatInterface';
import WriteTool from './WriteTool';
import DesignTool from './DesignTool';
import CodeTool from './CodeTool';
import VisionTool from './VisionTool';
import BrainTool from './BrainTool';
import VoiceTool from './VoiceTool';

interface DashboardProps {
  lang: Language;
  user: User;
  activeTool: ToolType;
  setActiveTool: (t: ToolType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ lang, user, activeTool, setActiveTool }) => {
  const isAR = lang === Language.AR;
  const [collapsed, setCollapsed] = useState(false);

  const tools = [
    { id: ToolType.CHAT, name: isAR ? 'نيكو الذكي' : 'Smart Nico', icon: '💬', desc: isAR ? 'دردشة ذكية ومتعددة المهام' : 'Smart multi-tasking chat' },
    { id: ToolType.WRITE, name: isAR ? 'Nico Write' : 'Nico Write', icon: '✍️', desc: isAR ? 'إنشاء المحتوى النصي' : 'Content creation' },
    { id: ToolType.DESIGN, name: isAR ? 'Nico Design' : 'Nico Design', icon: '🎨', desc: isAR ? 'توليد الصور والفيديو' : 'Image & Video gen' },
    { id: ToolType.CODE, name: isAR ? 'Nico Code' : 'Nico Code', icon: '💻', desc: isAR ? 'المساعد البرمجي' : 'Coding assistant' },
    { id: ToolType.VISION, name: isAR ? 'Nico Vision' : 'Nico Vision', icon: '👁️', desc: isAR ? 'الفهم البصري للصور' : 'Visual understanding' },
    { id: ToolType.BRAIN, name: isAR ? 'Nico Brain' : 'Nico Brain', icon: '🧠', desc: isAR ? 'التخطيط الاستراتيجي' : 'Strategic planning' },
    { id: ToolType.VOICE, name: isAR ? 'صوت نيكو' : 'Nico Voice', icon: '🎙️', desc: isAR ? 'محادثة صوتية فورية' : 'Real-time voice chat' },
  ];

  const renderTool = () => {
    switch (activeTool) {
      case ToolType.CHAT: return <ChatInterface lang={lang} />;
      case ToolType.WRITE: return <WriteTool lang={lang} />;
      case ToolType.DESIGN: return <DesignTool lang={lang} />;
      case ToolType.CODE: return <CodeTool lang={lang} />;
      case ToolType.VISION: return <VisionTool lang={lang} />;
      case ToolType.BRAIN: return <BrainTool lang={lang} />;
      case ToolType.VOICE: return <VoiceTool lang={lang} />;
      default: return <ChatInterface lang={lang} />;
    }
  };

  return (
    <div className="flex h-[calc(100vh-73px)] bg-slate-950 text-slate-200">
      {/* Sidebar */}
      <aside className={`transition-all duration-300 border-r border-slate-800 bg-slate-900/50 flex flex-col ${collapsed ? 'w-20' : 'w-72'}`}>
        <div className="p-4 flex-1 overflow-y-auto space-y-2">
          {!collapsed && <h3 className="px-4 text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">{isAR ? 'الأدوات' : 'Tools'}</h3>}
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                activeTool === tool.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                  : 'hover:bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span className="text-2xl">{tool.icon}</span>
              {!collapsed && (
                <div className="text-left rtl:text-right">
                  <div className="font-bold text-sm">{tool.name}</div>
                  <div className={`text-[10px] opacity-60 ${activeTool === tool.id ? 'text-indigo-100' : ''}`}>{tool.desc}</div>
                </div>
              )}
            </button>
          ))}
        </div>
        
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-4 border-t border-slate-800 hover:bg-slate-800 text-slate-400 transition-colors flex items-center justify-center"
        >
          {collapsed ? (isAR ? '→' : '←') : (isAR ? 'إخفاء القائمة ←' : 'Collapse Sidebar →')}
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {renderTool()}
      </main>
    </div>
  );
};

export default Dashboard;
