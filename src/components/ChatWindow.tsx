import React, { useState } from 'react';
import { ArrowLeft, Send, Sparkles, Brain, Lightbulb, MoreVertical } from 'lucide-react';

interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread?: number;
  avatar?: string;
}

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  time: string;
  type?: 'text' | 'ai-summary' | 'ai-suggestion';
}

interface ChatWindowProps {
  chat: Chat | null;
  onBack: () => void;
}

const dummyMessages: Message[] = [
  {
    id: '1',
    text: 'Hey! How\'s the project coming along?',
    sender: 'other',
    time: '10:30 AM'
  },
  {
    id: '2',
    text: 'Going really well! We\'ve made significant progress on the user interface and the backend API is almost complete.',
    sender: 'me',
    time: '10:32 AM'
  },
  {
    id: '3',
    text: 'That sounds great! What about the testing phase?',
    sender: 'other',
    time: '10:35 AM'
  },
  {
    id: '4',
    text: 'We\'re planning to start testing next week. The QA team is already preparing the test cases.',
    sender: 'me',
    time: '10:37 AM'
  },
  {
    id: '5',
    text: 'Perfect! Do you think we\'ll meet the deadline?',
    sender: 'other',
    time: '10:40 AM'
  },
  {
    id: '6',
    text: 'Yes, I\'m confident we\'ll deliver on time. The team has been really productive.',
    sender: 'me',
    time: '10:42 AM'
  }
];

const ChatWindow: React.FC<ChatWindowProps> = ({ chat, onBack }) => {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>(dummyMessages);
  const [showAISummary, setShowAISummary] = useState(false);
  const [showSmartReply, setShowSmartReply] = useState(false);

  console.log('ChatWindow rendered for chat:', chat?.name);

  if (!chat) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">No chat selected</p>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log('Sending message:', newMessage);
      const message: Message = {
        id: Date.now().toString(),
        text: newMessage,
        sender: 'me',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const handleSummarizeThread = () => {
    console.log('AI: Summarizing thread');
    setShowAISummary(true);

    const summaryMessage: Message = {
      id: Date.now().toString(),
      text: '🤖 **AI Summary**: This conversation discusses project progress. Key points: UI and backend API are nearly complete, testing starts next week with QA team preparing test cases, and the team is confident about meeting the deadline due to high productivity.',
      sender: 'other',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'ai-summary'
    };

    setMessages(prev => [...prev, summaryMessage]);
  };

  const handleSmartReply = () => {
    console.log('AI: Generating smart reply');
    setShowSmartReply(true);
  };

  const smartReplySuggestions = [
    "That's excellent news! 🎉",
    "Thanks for the update!",
    "Keep up the great work!",
    "Let me know if you need any support"
  ];

  const selectSmartReply = (reply: string) => {
    console.log('Selected smart reply:', reply);
    setNewMessage(reply);
    setShowSmartReply(false);
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="flex items-center space-x-3">
          <button
            title="More options"
            aria-label="More options"
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
              {chat.avatar || '👤'}
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">{chat.name}</h2>
              <p className="text-sm text-green-500">Online</p>
            </div>
          </div>
        </div>

        <button
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          title="More options"
          aria-label="More options"
        >
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* AI Tools Bar */}
      <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-indigo-50 border-b border-purple-100">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <button
            onClick={handleSummarizeThread}
            className="flex items-center space-x-2 bg-white border border-purple-200 px-3 py-2 rounded-full text-sm font-medium text-purple-700 hover:bg-purple-50 transition-colors whitespace-nowrap"
          >
            <Brain className="w-4 h-4" />
            <span>Summarize Thread</span>
          </button>

          <button
            onClick={handleSmartReply}
            className="flex items-center space-x-2 bg-white border border-purple-200 px-3 py-2 rounded-full text-sm font-medium text-purple-700 hover:bg-purple-50 transition-colors whitespace-nowrap"
          >
            <Lightbulb className="w-4 h-4" />
            <span>Smart Reply</span>
          </button>

          <div className="flex items-center space-x-1 text-xs text-purple-600">
            <Sparkles className="w-3 h-3 animate-pulse-ai" />
            <span>AI Ready</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div
              className={`message-bubble ${message.sender === 'me'
                  ? 'message-sent'
                  : message.type === 'ai-summary'
                    ? 'bg-purple-100 text-purple-900 border border-purple-200'
                    : 'message-received'
                }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.text}</p>
              <p className="text-xs opacity-70 mt-1">{message.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Smart Reply Suggestions */}
      {showSmartReply && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center space-x-2 mb-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-700">Smart Reply Suggestions</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {smartReplySuggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => selectSmartReply(suggestion)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-purple-50 hover:border-purple-200 transition-colors animate-slide-up"
                title="Send message"
                aria-label="Send message"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {suggestion}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowSmartReply(false)}
            className="text-xs text-gray-500 mt-2 hover:text-gray-700"
          >
            Hide suggestions
          </button>
        </div>
      )}

      {/* Message Input */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="w-full chat-input"
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="flex items-center justify-center w-10 h-10 bg-chat-primary text-white rounded-full hover:bg-blue-600 disabled:bg-gray-300 transition-colors"
            title="Send message"
            aria-label="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom spacing for mobile navigation */}
      <div className="h-16 sm:h-0"></div>
    </div>
  );
};

export default ChatWindow;