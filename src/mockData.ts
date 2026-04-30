import { Conversation, Message, User } from './types';

export const currentUser: User = {
  id: 'me',
  name: 'Sam',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam',
  status: 'online',
};

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alex Rivera', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', status: 'online' },
  { id: '2', name: 'Sarah Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', status: 'busy' },
  { id: '3', name: 'James Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James', status: 'offline' },
  { id: '4', name: 'Tech Team', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Team', status: 'online' },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    platform: 'whatsapp',
    participant: MOCK_USERS[0],
    lastMessage: 'Hey, are we still meeting today?',
    unreadCount: 2,
    timestamp: '10:30 AM',
  },
  {
    id: 'c2',
    platform: 'discord',
    participant: MOCK_USERS[3],
    lastMessage: 'New build is ready for testing!',
    unreadCount: 0,
    timestamp: '9:45 AM',
  },
  {
    id: 'c3',
    platform: 'slack',
    participant: MOCK_USERS[1],
    lastMessage: 'The report looks good, thanks Sarah.',
    unreadCount: 5,
    timestamp: 'Yesterday',
  },
  {
    id: 'c4',
    platform: 'telegram',
    participant: MOCK_USERS[2],
    lastMessage: 'Did you see that new AI update?',
    unreadCount: 1,
    timestamp: 'Mon',
  },
];

export const MOCK_MESSAGES: Record<string, Message[]> = {
  c1: [
    { id: 'm1', senderId: '1', text: 'Hey there!', timestamp: '10:25 AM', platform: 'whatsapp', status: 'read' },
    { id: 'm2', senderId: 'me', text: 'Hi Alex, what’s up?', timestamp: '10:28 AM', platform: 'whatsapp', status: 'read' },
    { id: 'm3', senderId: '1', text: 'Are we still meeting today?', timestamp: '10:30 AM', platform: 'whatsapp', status: 'read' },
  ],
};
