/* src/screens/features/ContactsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UserPlus, Star, Clock } from 'lucide-react';
import { Header } from '../../components/common/Header';
import SearchBar from '../../components/common/SearchBar';
import { Button } from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';

interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
  isFrequent: boolean;
  lastTransactionDate?: Date;
  totalTransactions: number;
  category: 'friend' | 'family' | 'business' | 'other';
}

export const ContactsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'recent' | 'favorites'>('all');

  // Mock contacts data
  const [contacts] = useState<Contact[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1 (555) 123-4567',
      isFrequent: true,
      lastTransactionDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      totalTransactions: 15,
      category: 'friend'
    },
    {
      id: '2',
      name: 'Sarah Wilson',
      email: 'sarah.wilson@email.com',
      phone: '+1 (555) 234-5678',
      isFrequent: true,
      lastTransactionDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
      totalTransactions: 8,
      category: 'friend'
    },
    {
      id: '3',
      name: 'Mom',
      phone: '+1 (555) 345-6789',
      isFrequent: true,
      lastTransactionDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 1 week ago
      totalTransactions: 25,
      category: 'family'
    },
    {
      id: '4',
      name: 'Coffee Shop',
      email: 'orders@coffeeshop.com',
      isFrequent: false,
      lastTransactionDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
      totalTransactions: 3,
      category: 'business'
    },
    {
      id: '5',
      name: 'Alex Chen',
      email: 'alex.chen@email.com',
      phone: '+1 (555) 456-7890',
      isFrequent: false,
      lastTransactionDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30), // 1 month ago
      totalTransactions: 2,
      category: 'friend'
    }
  ]);

  // Filter contacts based on search and active filter
  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = searchQuery === '' || 
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phone?.includes(searchQuery);

    const matchesFilter = 
      activeFilter === 'all' ||
      (activeFilter === 'recent' && contact.lastTransactionDate && 
       (Date.now() - contact.lastTransactionDate.getTime()) < (1000 * 60 * 60 * 24 * 30)) ||
      (activeFilter === 'favorites' && contact.isFrequent);

    return matchesSearch && matchesFilter;
  });

  // Sort contacts: favorites first, then by last transaction date
  const sortedContacts = [...filteredContacts].sort((a, b) => {
    if (a.isFrequent && !b.isFrequent) return -1;
    if (!a.isFrequent && b.isFrequent) return 1;
    
    if (a.lastTransactionDate && b.lastTransactionDate) {
      return b.lastTransactionDate.getTime() - a.lastTransactionDate.getTime();
    }
    if (a.lastTransactionDate && !b.lastTransactionDate) return -1;
    if (!a.lastTransactionDate && b.lastTransactionDate) return 1;
    
    return a.name.localeCompare(b.name);
  });

  const getContactInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'family': return 'bg-pink-100 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400';
      case 'friend': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400';
      case 'business': return 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-600 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const formatLastTransaction = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  const handleContactSelect = (contact: Contact) => {
    // Navigate to send money with pre-filled contact
    navigate('/send', { state: { recipient: contact } });
  };

  const filterOptions = [
    { key: 'all', label: 'All Contacts', icon: null },
    { key: 'recent', label: 'Recent', icon: Clock },
    { key: 'favorites', label: 'Favorites', icon: Star }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Contacts"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Search */}
        <SearchBar
          placeholder="Search contacts..."
          value={searchQuery}
          onChange={setSearchQuery}
          className="w-full"
        />

        {/* Filter Tabs */}
        <div className="flex space-x-2 bg-white dark:bg-gray-800 rounded-xl p-1 shadow-sm">
          {filterOptions.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.key}
                onClick={() => setActiveFilter(option.key as 'all' | 'recent' | 'favorites')}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  activeFilter === option.key
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {Icon && <Icon size={16} />}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        {/* Add Contact Button */}
        <Button
          onClick={() => console.log('Add new contact')}
          className="w-full"
          variant="outline"
        >
          <UserPlus size={16} className="mr-2" />
          Add New Contact
        </Button>

        {/* Contacts List */}
        {sortedContacts.length === 0 ? (
          <EmptyState
            title={searchQuery ? 'No contacts found' : 'No contacts yet'}
            description={
              searchQuery 
                ? 'Try adjusting your search terms'
                : 'Add contacts to start sending money quickly'
            }
            illustration={
              <div className="text-6xl mb-4">
                <Search className="w-16 h-16 mx-auto text-gray-300" />
              </div>
            }
            action={{
              label: 'Add Contact',
              onClick: () => console.log('Add contact')
            }}
          />
        ) : (
          <div className="space-y-3">
            {sortedContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => handleContactSelect(contact)}
                className="w-full bg-white dark:bg-gray-800 rounded-2xl p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
              >
                <div className="flex items-center space-x-4">
                  {/* Avatar */}
                  <div className="relative">
                    {contact.avatar ? (
                      <img 
                        src={contact.avatar} 
                        alt={contact.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">
                          {getContactInitials(contact.name)}
                        </span>
                      </div>
                    )}
                    
                    {contact.isFrequent && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                        <Star size={12} className="text-white fill-current" />
                      </div>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="flex-1 text-left">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {contact.name}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(contact.category)}`}>
                        {contact.category}
                      </span>
                    </div>
                    
                    <div className="space-y-1">
                      {contact.email && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {contact.email}
                        </p>
                      )}
                      {contact.phone && !contact.email && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {contact.phone}
                        </p>
                      )}
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-500">
                        <span>{contact.totalTransactions} transactions</span>
                        {contact.lastTransactionDate && (
                          <span>Last: {formatLastTransaction(contact.lastTransactionDate)}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="text-gray-400">
                    <span>&gt;</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
