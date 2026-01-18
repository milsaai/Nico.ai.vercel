
export enum Language {
  AR = 'ar',
  EN = 'en'
}

export enum ToolType {
  CHAT = 'chat',
  WRITE = 'write',
  DESIGN = 'design',
  CODE = 'code',
  WEB = 'web',
  VISION = 'vision',
  BRAIN = 'brain',
  VOICE = 'voice'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'free' | 'pro' | 'enterprise';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  type?: 'text' | 'image' | 'video' | 'code';
  mediaUrl?: string;
}

export interface Conversation {
  id: string;
  title: string;
  tool: ToolType;
  messages: ChatMessage[];
  updatedAt: number;
}
