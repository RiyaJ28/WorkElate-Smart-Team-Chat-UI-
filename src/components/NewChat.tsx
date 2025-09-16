import React, { useState } from 'react';
import { ArrowLeft, Users, Sparkles, Send, Wand2 } from 'lucide-react';

interface NewChatProps {
  onBack: () => void;
  onChatCreated: (participantName: string) => void;
}

const NewChat: React.FC<NewChatProps> = ({ onBack, onChatCreated }) => {
  const [participantName, setParticipantName] = useState('');
  const [showIcebreaker, setShowIcebreaker] = useState(false);
  const [generatedIcebreaker, setGeneratedIcebreaker] = useState('');

  console.log('NewChat component rendered');

  const handleCreateChat = () => {
    if (participantName.trim()) {
      console.log('Creating chat with:', participantName);
      onChatCreated(participantName.trim());
    }
  };

  const generateIcebreaker = () => {
    console.log('AI: Generating icebreaker for:', participantName);
    
    const icebreakers = [
      `Hi ${participantName}! 👋 Hope you're having a great day! I wanted to touch base about our upcoming project collaboration.`,
      `Hello ${participantName}! 🌟 I've been looking forward to working together. How has your week been going so far?`,
      `Hey ${participantName}! 😊 I hope this message finds you well. I'm excited to kick off our collaboration!`,
      `Hi there ${participantName}! 🚀 Ready to tackle some exciting challenges together? Looking forward to our partnership!`,
      `Hello ${participantName}! ✨ I've heard great things about your work. Excited to collaborate and learn from each other!`
    ];
    
    const randomIcebreaker = icebreakers[Math.floor(Math.random() * icebreakers.length)];
    setGeneratedIcebreaker(randomIcebreaker);
    setShowIcebreaker(true);
  };

  const useGeneratedIcebreaker = () => {
    console.log('Using generated icebreaker');
    // This would typically set the icebreaker as the first message
    // For now, we'll just create the chat
    handleCreateChat();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Go back"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">New Chat</h2>
            <p className="text-sm text-gray-500">Start a conversation</p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-md mx-auto">
        {/* Participant Input */}
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Start a New Conversation</h3>
            <p className="text-gray-500">Enter the name of the person you'd like to chat with</p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="participant" className="block text-sm font-medium text-gray-700 mb-2">
                Participant Name
              </label>
              <input
                id="participant"
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                placeholder="Enter name..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-chat-primary focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleCreateChat()}
              />
            </div>

            {/* AI Icebreaker Section */}
            {participantName.trim() && (
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-4 animate-fade-in">
                <div className="flex items-center space-x-2 mb-3">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-semibold text-purple-900">AI Icebreaker</span>
                </div>
                
                {!showIcebreaker ? (
                  <div>
                    <p className="text-sm text-purple-700 mb-3">
                      Let AI generate a friendly conversation starter for you!
                    </p>
                    <button
                      onClick={generateIcebreaker}
                      className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      <Wand2 className="w-4 h-4" />
                      <span>Generate Icebreaker</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 animate-slide-up">
                    <div className="bg-white border border-purple-200 rounded-lg p-3">
                      <p className="text-sm text-gray-700">{generatedIcebreaker}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={useGeneratedIcebreaker}
                        className="flex items-center space-x-2 bg-purple-600 text-white px-3 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm"
                      >
                        <Send className="w-3 h-3" />
                        <span>Use This Message</span>
                      </button>
                      <button
                        onClick={generateIcebreaker}
                        className="px-3 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors text-sm"
                      >
                        Generate New
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Create Chat Button */}
            <button
              onClick={handleCreateChat}
              disabled={!participantName.trim()}
              className="w-full bg-chat-primary text-white py-3 rounded-xl font-medium hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Start Chat
            </button>
          </div>

          {/* Quick Contacts */}
          <div className="mt-8">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Contacts</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'Sarah Johnson', avatar: '👩‍💼', role: 'Project Manager' },
                { name: 'Alex Chen', avatar: '👨‍💻', role: 'Developer' },
                { name: 'Emma Wilson', avatar: '🎨', role: 'Designer' },
                { name: 'Mike Davis', avatar: '🚀', role: 'Product Lead' }
              ].map((contact) => (
                <button
                  key={contact.name}
                  onClick={() => setParticipantName(contact.name)}
                  className="flex items-center space-x-2 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <span className="text-lg">{contact.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{contact.name}</p>
                    <p className="text-xs text-gray-500 truncate">{contact.role}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom spacing for mobile navigation */}
      <div className="h-20 sm:h-4"></div>
    </div>
  );
};

export default NewChat;