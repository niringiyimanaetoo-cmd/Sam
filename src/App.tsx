/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  MessageSquare, 
  Hash, 
  Send, 
  Search, 
  Plus, 
  MoreVertical, 
  Settings, 
  LayoutDashboard,
  MessageCircle,
  Slack,
  Twitter,
  Send as Telegram,
  Layers,
  Bell,
  User as UserIcon,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Platform, Conversation, User } from './types';
import { MOCK_CONVERSATIONS, MOCK_MESSAGES, currentUser } from './mockData';
import { cn } from '@/lib/utils';

const PLATFORMS: { id: Platform | 'all'; icon: any; color: string; bg: string }[] = [
  { id: 'all', icon: Layers, color: 'text-foreground', bg: 'bg-foreground/10' },
  { id: 'whatsapp', icon: MessageCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { id: 'discord', icon: MessageSquare, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
  { id: 'slack', icon: Slack, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { id: 'telegram', icon: Telegram, color: 'text-sky-500', bg: 'bg-sky-500/10' },
  { id: 'twitter', icon: Twitter, color: 'text-blue-400', bg: 'bg-blue-400/10' },
];

export default function App() {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'all'>('all');
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(MOCK_CONVERSATIONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageText, setMessageText] = useState('');

  const filteredConversations = useMemo(() => {
    return MOCK_CONVERSATIONS.filter(c => {
      const matchesPlatform = selectedPlatform === 'all' || c.platform === selectedPlatform;
      const matchesSearch = c.participant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesPlatform && matchesSearch;
    });
  }, [selectedPlatform, searchQuery]);

  const currentMessages = useMemo(() => {
    if (!selectedConversation) return [];
    return MOCK_MESSAGES[selectedConversation.id] || [];
  }, [selectedConversation]);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    // Logic for sending message would go here
    setMessageText('');
  };

  return (
    <TooltipProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden font-sans">
        {/* Platform Rail - ONE TAP SWITCHING */}
        <div className="w-16 flex flex-col items-center py-4 border-r bg-muted/30 gap-4">
          <div className="p-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg">
              <LayoutDashboard size={24} />
            </div>
          </div>
          <Separator className="w-10 mb-2" />
          <div className="flex flex-col gap-3 flex-1 overflow-y-auto no-scrollbar items-center w-full px-2">
            {PLATFORMS.map((p) => (
              <Tooltip key={p.id}>
                <TooltipTrigger asChild>
                  <button
                    id={`platform-${p.id}`}
                    onClick={() => setSelectedPlatform(p.id)}
                    className={cn(
                      "relative group w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300",
                      selectedPlatform === p.id 
                        ? cn("bg-primary text-primary-foreground shadow-md scale-110") 
                        : "text-muted-foreground hover:bg-muted hover:text-foreground hover:scale-105"
                    )}
                  >
                    {selectedPlatform === p.id && (
                      <motion.div 
                        layoutId="platform-indicator"
                        className="absolute -left-1 w-1 h-8 bg-primary rounded-r-full"
                      />
                    )}
                    <p.icon size={22} className={selectedPlatform === p.id ? "text-white" : p.color} />
                    {MOCK_CONVERSATIONS.filter(c => c.platform === p.id && c.unreadCount > 0).length > 0 && (
                      <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-background rounded-full" />
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p className="capitalize">{p.id}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
          <Separator className="w-10 mt-auto" />
          <div className="flex flex-col gap-4 mt-auto">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Bell size={20} />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative focus:outline-none">
                  <Avatar className="w-10 h-10 border-2 border-transparent hover:border-primary transition-all">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem><UserIcon className="mr-2 h-4 w-4" /> Profile</DropdownMenuItem>
                <DropdownMenuItem><Settings className="mr-2 h-4 w-4" /> Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive"><LogOut className="mr-2 h-4 w-4" /> Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Sidebar - Conversations */}
        <div className="w-80 border-r flex flex-col bg-card/50">
          <div className="p-6 pb-2">
            <h1 className="text-xl font-bold tracking-tight mb-4 flex items-center justify-between">
              {selectedPlatform === 'all' ? 'All Messages' : <span className="capitalize">{selectedPlatform}</span>}
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                <Plus size={18} />
              </Button>
            </h1>
            <div className="relative mb-4">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                className="pl-9 bg-muted/50 border-none transition-all focus-visible:ring-1"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <ScrollArea className="flex-1">
            <div className="px-3 pb-4">
              {filteredConversations.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center px-4">
                  <div className="p-4 rounded-full bg-muted mb-4 opacity-50">
                    <MessageSquare size={32} />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">No conversations found</p>
                </div>
              ) : (
                filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv)}
                    className={cn(
                      "w-full flex items-start gap-3 p-3 rounded-xl mb-1 text-left transition-all group",
                      selectedConversation?.id === conv.id 
                        ? "bg-primary text-primary-foreground shadow-sm" 
                        : "hover:bg-muted"
                    )}
                  >
                    <div className="relative">
                      <Avatar className="h-12 w-12 shrink-0 border-2 border-background">
                        <AvatarImage src={conv.participant.avatar} />
                        <AvatarFallback>{conv.participant.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className={cn(
                        "absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-background flex items-center justify-center shadow-sm",
                        PLATFORMS.find(p => p.id === conv.platform)?.bg || "bg-muted"
                      )}>
                        {(() => {
                           const Icon = PLATFORMS.find(p => p.id === conv.platform)?.icon || MessageSquare;
                           return <Icon size={10} className={PLATFORMS.find(p => p.id === conv.platform)?.color} />
                        })()}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0 pr-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold truncate text-[15px]">
                          {conv.participant.name}
                        </span>
                        <span className={cn(
                          "text-[10px] whitespace-nowrap",
                          selectedConversation?.id === conv.id ? "text-primary-foreground/70" : "text-muted-foreground"
                        )}>
                          {conv.timestamp}
                        </span>
                      </div>
                      <p className={cn(
                        "text-xs truncate italic line-clamp-1 opacity-80",
                        selectedConversation?.id === conv.id ? "text-primary-foreground/90" : "text-muted-foreground"
                      )}>
                        {conv.lastMessage}
                      </p>
                    </div>
                    {conv.unreadCount > 0 && selectedConversation?.id !== conv.id && (
                      <Badge className="h-5 min-w-5 flex items-center justify-center px-1 rounded-full bg-primary text-primary-foreground scale-90">
                        {conv.unreadCount}
                      </Badge>
                    )}
                  </button>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-background/50">
          <AnimatePresence mode="wait">
            {selectedConversation ? (
              <motion.div
                key={selectedConversation.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex-1 flex flex-col h-full"
              >
                {/* Header */}
                <header className="h-16 border-b flex items-center justify-between px-6 bg-card/30 backdrop-blur-md sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <div className="relative cursor-pointer hover:opacity-80 transition-opacity">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={selectedConversation.participant.avatar} />
                        <AvatarFallback>{selectedConversation.participant.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className={cn(
                        "absolute bottom-0 right-0 w-3 h-3 border-2 border-background rounded-full",
                        selectedConversation.participant.status === 'online' ? "bg-green-500" : 
                        selectedConversation.participant.status === 'busy' ? "bg-amber-500" : "bg-muted-foreground"
                      )} />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold flex items-center gap-2">
                        {selectedConversation.participant.name}
                        {selectedConversation.participant.status === 'busy' && (
                          <span className="text-[10px] text-muted-foreground font-normal bg-muted px-1.5 py-0.5 rounded">In a meeting</span>
                        )}
                      </h2>
                      <p className="text-[10px] text-muted-foreground flex items-center gap-1 uppercase tracking-wider font-semibold">
                        {(() => {
                           const Icon = PLATFORMS.find(p => p.id === selectedConversation.platform)?.icon || MessageSquare;
                           return <Icon size={10} className="mr-0.5" />
                        })()}
                        {selectedConversation.platform}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted h-9 w-9">
                      <Search size={18} />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted h-9 w-9">
                      <Bell size={18} />
                    </Button>
                    <Separator orientation="vertical" className="h-6 mx-1" />
                    <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted h-9 w-9">
                      <MoreVertical size={18} />
                    </Button>
                  </div>
                </header>

                {/* Messages */}
                <ScrollArea className="flex-1 p-6">
                  <div className="max-w-3xl mx-auto space-y-6">
                    <div className="flex flex-col items-center justify-center mb-8">
                       <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold bg-muted/80 px-3 py-1 rounded-full mb-4">
                        Today
                       </span>
                    </div>
                    
                    {currentMessages.length > 0 ? (
                      currentMessages.map((msg, i) => {
                        const isMe = msg.senderId === 'me';
                        return (
                          <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, x: isMe ? 20 : -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className={cn(
                              "flex flex-col max-w-[80%]",
                              isMe ? "ml-auto items-end" : "mr-auto items-start"
                            )}
                          >
                            <div className={cn(
                              "relative px-4 py-3 shadow-none text-sm group",
                              isMe 
                                ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-none" 
                                : "bg-muted text-foreground rounded-2xl rounded-tl-none"
                            )}>
                              {msg.text}
                              <div className={cn(
                                "flex items-center gap-1 mt-1 opacity-70 text-[9px]",
                                isMe ? "justify-end" : "justify-start"
                              )}>
                                {msg.timestamp}
                                {isMe && (
                                  <span className="flex items-center">
                                    <ChevronRight size={10} className="-mr-0.5" />
                                    <ChevronRight size={10} />
                                  </span>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                        <Avatar className="h-20 w-20 mb-4 ring-4 ring-muted">
                          <AvatarImage src={selectedConversation.participant.avatar} />
                        </Avatar>
                        <h3 className="text-lg font-bold mb-1">{selectedConversation.participant.name}</h3>
                        <p className="text-sm text-muted-foreground">Start a conversation on his {selectedConversation.platform}</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="p-6 pt-0 bg-background/30 backdrop-blur-sm sticky bottom-0">
                  <div className="max-w-3xl mx-auto">
                    <div className="relative group bg-muted/50 rounded-2xl border-2 border-transparent transition-all focus-within:border-primary/20 focus-within:bg-card">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground">
                          <Plus size={20} />
                        </Button>
                      </div>
                      <Input
                        placeholder={`Message through ${selectedConversation.platform}...`}
                        className="h-14 pl-14 pr-16 bg-transparent border-none text-base focus-visible:ring-0 shadow-none"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        <Button 
                          onClick={handleSendMessage}
                          size="icon" 
                          className={cn(
                            "h-9 w-9 rounded-xl transition-all",
                            messageText.trim() ? "scale-100" : "scale-90 opacity-50 grayscale"
                          )}
                          disabled={!messageText.trim()}
                        >
                          <Send size={18} />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center gap-4 px-2">
                      <button className="text-[10px] text-muted-foreground hover:text-foreground uppercase tracking-widest font-bold flex items-center gap-1 transition-colors">
                        <Hash size={10} /> format
                      </button>
                      <button className="text-[10px] text-muted-foreground hover:text-foreground uppercase tracking-widest font-bold flex items-center gap-1 transition-colors">
                        <Layers size={10} /> snippets
                      </button>
                      <div className="ml-auto flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[10px] text-muted-foreground font-bold tracking-tight uppercase">Encryption: Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-muted/10">
                <div className="w-32 h-32 rounded-3xl bg-card border-2 border-dashed border-muted flex items-center justify-center mb-8 rotate-3 shadow-sm">
                   <MessageCircle size={64} className="text-muted opacity-40 translate-x-1 -translate-y-1" />
                </div>
                <h2 className="text-3xl font-black tracking-tight mb-4">Welcome to Universal Chat</h2>
                <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
                  Select a conversation from the sidebar to start messaging across all your preferred platforms.
                  Use the left rail for <span className="font-bold text-foreground">One-Tap switching</span> between Discord, Slack, WhatsApp and more.
                </p>
                <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
                  <div className="p-4 rounded-3xl bg-card border hover:border-primary/50 transition-colors text-left cursor-pointer group">
                    <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                      <Layers size={20} />
                    </div>
                    <h3 className="font-bold text-sm mb-1">Unified Inbox</h3>
                    <p className="text-xs text-muted-foreground">See all messages from every platform in a single view.</p>
                  </div>
                  <div className="p-4 rounded-3xl bg-card border hover:border-primary/50 transition-colors text-left cursor-pointer group">
                    <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center text-secondary-foreground mb-3 group-hover:scale-110 transition-transform">
                      <Settings size={20} />
                    </div>
                    <h3 className="font-bold text-sm mb-1">Custom Filters</h3>
                    <p className="text-xs text-muted-foreground">Setup automation and smart filters for your workflows.</p>
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </TooltipProvider>
  );
}
