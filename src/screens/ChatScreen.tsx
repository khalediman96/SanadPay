/* src/screens/ChatScreen.tsx */
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowLeft, Paperclip, Phone, Video, MoreVertical } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  timestamp: Date;
  isUser: boolean;
  type: 'text' | 'image' | 'file';
  status?: 'sent' | 'delivered' | 'read';
}

interface SupportAgent {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'busy';
  role: string;
}

const supportAgent: SupportAgent = {
  id: 'agent-1',
  name: 'Sarah Johnson',
  avatar: '👩‍💼',
  status: 'online',
  role: 'Customer Support'
};

const initialMessages: Message[] = [
  {
    id: '1',
    text: 'Hello! I\'m Sarah from WalletPlus support. How can I help you today?',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    isUser: false,
    type: 'text',
    status: 'read'
  },
  {
    id: '2',
    text: 'Hi! I\'m having trouble adding my credit card to the app.',
    timestamp: new Date(Date.now() - 1000 * 60 * 4),
    isUser: true,
    type: 'text',
    status: 'read'
  },
  {
    id: '3',
    text: 'I\'d be happy to help you with that! Can you tell me what error message you\'re seeing when you try to add your card?',
    timestamp: new Date(Date.now() - 1000 * 60 * 3),
    isUser: false,
    type: 'text',
    status: 'read'
  }
];

export const ChatScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: newMessage,
      timestamp: new Date(),
      isUser: true,
      type: 'text',
      status: 'sent'
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    
    // Simulate typing indicator
    setIsTyping(true);
    
    // Simulate agent response
    setTimeout(() => {
      setIsTyping(false);
      const agentResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAutoResponse(newMessage),
        timestamp: new Date(),
        isUser: false,
        type: 'text',
        status: 'sent'
      };
      setMessages(prev => [...prev, agentResponse]);
    }, 2000);
  };

  const getAutoResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('card') || message.includes('payment method')) {
      return 'I can help you with card-related issues! Here are some quick steps:\n\n1. Go to Settings > Payment Methods\n2. Tap "Add New Card"\n3. Ensure your card details are correct\n4. Check if your card is supported\n\nIs your card showing any specific error message?';
    } else if (message.includes('transaction') || message.includes('transfer')) {
      return 'For transaction issues, I can help you with:\n\n• Viewing transaction history\n• Reporting unauthorized transactions\n• Understanding transaction fees\n• Troubleshooting failed transfers\n\nWhich specific transaction issue are you experiencing?';
    } else if (message.includes('login') || message.includes('password')) {
      return 'For login issues, try these steps:\n\n1. Use "Forgot Password" to reset your password\n2. Clear your app cache\n3. Ensure you\'re using the correct email/phone\n4. Check if your account is locked\n\nIf none of these work, I can help you recover your account. What exactly happens when you try to log in?';
    } else if (message.includes('budget') || message.includes('spending')) {
      return 'I\'d be happy to help you with budget management! You can:\n\n• Set monthly spending limits\n• Track expenses by category\n• Receive spending alerts\n• View detailed analytics\n\nWould you like me to guide you through setting up your first budget?';
    } else if (message.includes('fee') || message.includes('charge')) {
      return 'Here\'s information about our fees:\n\n• Account maintenance: Free\n• Domestic transfers: Free\n• International transfers: $2.99\n• ATM withdrawals: Free (first 4/month)\n• Card replacement: $5\n\nWhich specific fee would you like to know more about?';
    } else if (message.includes('security') || message.includes('safe')) {
      return 'Your security is our top priority! We offer:\n\n• Two-factor authentication\n• Biometric login (Face ID/Touch ID)\n• Real-time fraud monitoring\n• Encrypted data storage\n• Transaction alerts\n\nIs there a specific security feature you\'d like to set up?';
    } else {
      return 'Thank you for reaching out! I\'m here to help with any questions about WalletPlus. You can ask me about:\n\n💳 Payment methods\n💰 Transactions & fees\n🔒 Account security\n📊 Budget tracking\n⚙️ App settings\n\nWhat would you like assistance with today?';
    }
  };

  const formatTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
            >
              <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                  <span className="text-lg">{supportAgent.avatar}</span>
                </div>
                <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${
                  supportAgent.status === 'online' ? 'bg-green-500' : 
                  supportAgent.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-400'
                }`}></div>
              </div>
              
              <div>
                <h1 className="font-semibold text-gray-900 dark:text-white">{supportAgent.name}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {supportAgent.role} • {supportAgent.status}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
              <Phone size={18} className="text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
              <Video size={18} className="text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
              <MoreVertical size={18} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
              message.isUser
                ? 'bg-blue-600 text-white rounded-br-sm'
                : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-bl-sm'
            }`}>
              <p className="text-sm">{message.text}</p>
              <div className={`flex items-center justify-between mt-1 ${
                message.isUser ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
              }`}>
                <span className="text-xs">{formatTime(message.timestamp)}</span>
                {message.isUser && (
                  <span className="text-xs ml-2">
                    {message.status === 'sent' && '✓'}
                    {message.status === 'delivered' && '✓✓'}
                    {message.status === 'read' && '✓✓'}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-bl-sm px-4 py-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-end space-x-3">
          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
            <Paperclip size={20} />
          </button>
          
          <div className="flex-1 relative">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-2xl resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 max-h-32"
              rows={1}
            />
          </div>
          
          <button
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            className={`p-2 rounded-full transition-colors ${
              newMessage.trim()
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={18} />
          </button>
        </div>
        
        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            onClick={() => setNewMessage('I need help with adding a payment method')}
            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            💳 Payment Issues
          </button>
          <button
            onClick={() => setNewMessage('I have a question about transaction fees')}
            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            💰 Fees
          </button>
          <button
            onClick={() => setNewMessage('I need help with account security')}
            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            🔒 Security
          </button>
          <button
            onClick={() => setNewMessage('How do I set up budget tracking?')}
            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            📊 Budget Help
          </button>
        </div>
      </div>
    </div>
  );
};
