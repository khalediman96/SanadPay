/* src/screens/HelpScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, MessageCircle, Phone, Mail, Search, ExternalLink } from 'lucide-react';
import { Header } from '../components/common/Header';
import SearchBar from '../components/common/SearchBar';
import { Button } from '../components/common/Button';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const HelpScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const faqData: FAQItem[] = [
    {
      id: '1',
      question: 'How do I send money to someone?',
      answer: 'To send money, go to the Send Money screen, enter the recipient\'s details and amount, then confirm the transaction. You can send money using their phone number, email, or by scanning a QR code.',
      category: 'transactions'
    },
    {
      id: '2',
      question: 'What are the transaction limits?',
      answer: 'Daily sending limit is $5,000 per day. Monthly limit is $20,000. For higher limits, please contact support to verify your account.',
      category: 'transactions'
    },
    {
      id: '3',
      question: 'How do I add a new payment method?',
      answer: 'Go to Wallet > Add Card, then enter your card details. We support Visa, Mastercard, and American Express. Your card information is encrypted and secure.',
      category: 'payments'
    },
    {
      id: '4',
      question: 'Is my money safe with WalletPlus?',
      answer: 'Yes, your money is protected by bank-level security, 256-bit encryption, and fraud monitoring. We are FDIC insured and comply with all financial regulations.',
      category: 'security'
    },
    {
      id: '5',
      question: 'How do I enable biometric authentication?',
      answer: 'Go to Settings > Security > Biometric Login. You can enable fingerprint or face recognition for quick and secure access to your account.',
      category: 'security'
    },
    {
      id: '6',
      question: 'What fees does WalletPlus charge?',
      answer: 'Sending money to friends and family is free. Card transactions have a 2.9% fee. International transfers have additional fees. Check our fee schedule for details.',
      category: 'fees'
    },
    {
      id: '7',
      question: 'How long do transfers take?',
      answer: 'Instant transfers between WalletPlus users are free and immediate. Bank transfers take 1-3 business days. Card transfers are instant but may have fees.',
      category: 'transactions'
    },
    {
      id: '8',
      question: 'Can I cancel a transaction?',
      answer: 'You can cancel pending transactions before they are processed. Once completed, transactions cannot be cancelled, but you can request money back from the recipient.',
      category: 'transactions'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Topics', icon: '📋' },
    { id: 'transactions', name: 'Transactions', icon: '💸' },
    { id: 'payments', name: 'Payment Methods', icon: '💳' },
    { id: 'security', name: 'Security', icon: '🔒' },
    { id: 'fees', name: 'Fees & Limits', icon: '💰' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const contactOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team',
      action: () => console.log('Open live chat')
    },
    {
      icon: Phone,
      title: 'Call Support',
      description: '1-800-WALLET-PLUS',
      action: () => console.log('Call support')
    },
    {
      icon: Mail,
      title: 'Email Us',
      description: 'support@walletplus.com',
      action: () => console.log('Open email')
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Help & Support"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Search */}
        <SearchBar
          placeholder="Search help articles..."
          value={searchQuery}
          onChange={setSearchQuery}
          className="w-full"
        />

        {/* Categories */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Browse Topics
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 rounded-xl text-left transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{category.icon}</span>
                  <span className="font-medium">{category.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h3>
          
          {filteredFAQs.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center">
              <Search className="w-12 h-12 mx-auto text-gray-300 mb-4" />
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No results found
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                Try adjusting your search terms or browse by category
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFAQs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-900 dark:text-white pr-4">
                        {faq.question}
                      </h4>
                      {expandedFAQ === faq.id ? (
                        <ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
                      ) : (
                        <ChevronRight size={20} className="text-gray-400 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                  
                  {expandedFAQ === faq.id && (
                    <div className="px-4 pb-4">
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contact Support */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Still Need Help?
          </h3>
          <div className="space-y-3">
            {contactOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <button
                  key={index}
                  onClick={option.action}
                  className="w-full bg-white dark:bg-gray-800 rounded-2xl p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                      <Icon size={20} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 text-left">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {option.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {option.description}
                      </p>
                    </div>
                    <ExternalLink size={16} className="text-gray-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Resources
          </h3>
          <div className="grid grid-cols-1 gap-3">
            <Button
              variant="outline"
              className="justify-between"
              onClick={() => console.log('Open security tips')}
            >
              <span>Security Tips</span>
              <ExternalLink size={16} />
            </Button>
            <Button
              variant="outline"
              className="justify-between"
              onClick={() => console.log('Open fee schedule')}
            >
              <span>Fee Schedule</span>
              <ExternalLink size={16} />
            </Button>
            <Button
              variant="outline"
              className="justify-between"
              onClick={() => console.log('Open terms')}
            >
              <span>Terms of Service</span>
              <ExternalLink size={16} />
            </Button>
            <Button
              variant="outline"
              className="justify-between"
              onClick={() => console.log('Open privacy')}
            >
              <span>Privacy Policy</span>
              <ExternalLink size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
