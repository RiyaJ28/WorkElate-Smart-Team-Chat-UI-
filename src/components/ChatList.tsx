import React, { useState } from 'react';
import { Search, MessageCircle, Clock, Sparkles } from 'lucide-react';

interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread?: number;
  avatar?: string;
  isOnline?: boolean;
}

interface ChatListProps {
  onChatSelect: (chat: Chat) => void;
  onNewChat: () => void;
}

const dummyChats: Chat[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    lastMessage: 'Thanks for the project update! Looks great.',
    time: '2:30 PM',
    unread: 2,
    avatar: '👩‍💼',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Development Team',
    lastMessage: 'Mike: The new feature is ready for testing',
    time: '1:45 PM',
    unread: 5,
    avatar: '👥',
    isOnline: false,
  },
  {
    id: '3',
    name: 'Alex Chen',
    lastMessage: 'Perfect! See you at the meeting tomorrow.',
    time: '12:15 PM',
    avatar: '👨‍💻',
    isOnline: true,
  },
  {
    id: '4',
    name: 'Design Review',
    lastMessage: "Emma: I've uploaded the latest mockups",
    time: '11:30 AM',
    unread: 1,
    avatar: '🎨',
    isOnline: false,
  },
  {
    id: '5',
    name: 'Product Marketing',
    lastMessage: 'The campaign results are in - very promising!',
    time: 'Yesterday',
    avatar: '📊',
    isOnline: false,
  },
  {
    id: '6',
    name: 'Lisa Rodriguez',
    lastMessage: 'Could you review the quarterly report?',
    time: 'Yesterday',
    avatar: '👩‍💼',
    isOnline: false,
  },
];

const ChatList: React.FC<ChatListProps> = ({ onChatSelect, onNewChat }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleChatClick = (chat: Chat) => {
    onChatSelect(chat);
  };

  // Filter chats based on search query
  const filteredChats = dummyChats.filter(
    (chat) =>
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Search Bar */}
      <div className="sticky top-0 bg-white z-10 px-4 py-4 border-b border-gray-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-chat-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Suggestions Banner */}
      <div className="mx-4 mt-4 mb-2">
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              <Sparkles className="w-6 h-6 text-purple-600 animate-pulse-ai" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-purple-900">Assistant Ready</h3>
              <p className="text-xs text-purple-700 mt-1">
                Get summaries, reply suggestions, and conversation insights
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="divide-y divide-gray-100">
        {filteredChats.length > 0 ? (
          filteredChats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => handleChatClick(chat)}
              className="px-4 py-4 hover:bg-gray-50 cursor-pointer transition-colors animate-fade-in"
            >
              <div className="flex items-center space-x-3">
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-lg">
                    {chat.avatar}
                  </div>
                  {chat.isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>

                {/* Chat Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                      {chat.name}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {chat.time}
                      </span>
                      {chat.unread && (
                        <span className="bg-chat-primary text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                          {chat.unread}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 truncate mt-1">
                    {chat.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 py-6">No conversations found</p>
        )}
      </div>

      {/* Floating Action Button - Mobile */}
      <button
        onClick={onNewChat}
        className="fixed bottom-20 right-4 sm:hidden w-14 h-14 bg-chat-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors z-20"
        aria-label="Start new chat"
        title="Start new chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Bottom spacing for mobile navigation */}
      <div className="h-20 sm:h-4"></div>
    </div>
  );
};

export default ChatList;
