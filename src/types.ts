
export type Platform = 'whatsapp' | 'messenger' | 'discord' | 'slack' | 'telegram' | 'twitter';

export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'busy';
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  platform: Platform;
  status: 'sent' | 'delivered' | 'read';
}

export interface Conversation {
  id: string;
  platform: Platform;
  participant: User;
  lastMessage: string;
  unreadCount: number;
  timestamp: string;
}

export interface ThemeSettings {
  primaryColor: string;
  sidebarVariant: 'full' | 'compact';
  fontSize: 'sm' | 'base' | 'lg';
}
