import React, { useState } from 'react';
import { MessageSquare, Plus, Users, Sparkles } from 'lucide-react';
import ChatList from './components/ChatList';
import ChatWindow from './components/ChatWindow';
import NewChat from './components/NewChat';

type Screen = 'chatList' | 'chatWindow' | 'newChat';

interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread?: number;
  avatar?: string;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('chatList');
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);

  console.log('App rendered with currentScreen:', currentScreen);

  const handleChatSelect = (chat: Chat) => {
    console.log('Chat selected:', chat);
    setSelectedChat(chat);
    setCurrentScreen('chatWindow');
  };

  const handleBackToList = () => {
    console.log('Navigating back to chat list');
    setCurrentScreen('chatList');
    setSelectedChat(null);
  };

  const handleNewChat = () => {
    console.log('Opening new chat screen');
    setCurrentScreen('newChat');
  };

  const handleChatCreated = (participantName: string) => {
    console.log('New chat created with:', participantName);
    const newChat: Chat = {
      id: Date.now().toString(),
      name: participantName,
      lastMessage: "Chat started",
      time: "now",
      avatar: "👤"
    };
    setSelectedChat(newChat);
    setCurrentScreen('chatWindow');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'chatList':
        return (
          <ChatList 
            onChatSelect={handleChatSelect}
            onNewChat={handleNewChat}
          />
        );
      case 'chatWindow':
        return (
          <ChatWindow 
            chat={selectedChat}
            onBack={handleBackToList}
          />
        );
      case 'newChat':
        return (
          <NewChat 
            onBack={handleBackToList}
            onChatCreated={handleChatCreated}
          />
        );
      default:
        return <ChatList onChatSelect={handleChatSelect} onNewChat={handleNewChat} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Smart Team Chat</h1>
                <p className="text-sm text-gray-500">AI-Enhanced Communication</p>
              </div>
            </div>
            
            {currentScreen === 'chatList' && (
              <button
                onClick={handleNewChat}
                className="flex items-center space-x-2 bg-chat-primary text-white px-4 py-2 rounded-full hover:bg-blue-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Chat</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto">
        {renderScreen()}
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 sm:hidden">
        <div className="flex items-center justify-around py-2">
          <button
            onClick={() => setCurrentScreen('chatList')}
            className={`flex flex-col items-center p-2 ${
              currentScreen === 'chatList' ? 'text-chat-primary' : 'text-gray-500'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-xs mt-1">Chats</span>
          </button>
          <button
            onClick={handleNewChat}
            className={`flex flex-col items-center p-2 ${
              currentScreen === 'newChat' ? 'text-chat-primary' : 'text-gray-500'
            }`}
          >
            <Plus className="w-5 h-5" />
            <span className="text-xs mt-1">New</span>
          </button>
          <button className="flex flex-col items-center p-2 text-gray-500">
            <Users className="w-5 h-5" />
            <span className="text-xs mt-1">Teams</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;