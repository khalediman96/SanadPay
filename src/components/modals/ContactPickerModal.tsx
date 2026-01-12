import React, { useState, useMemo } from 'react';

interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
  walletAddress?: string;
  isFrequent?: boolean;
  lastTransactionDate?: string;
  totalTransactions?: number;
  category?: 'family' | 'friends' | 'business' | 'other';
}

interface ContactGroup {
  title: string;
  contacts: Contact[];
}

interface ContactPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectContact: (contact: Contact) => void;
  contacts: Contact[];
  title?: string;
  allowMultiSelect?: boolean;
  selectedContacts?: Contact[];
  onSelectMultiple?: (contacts: Contact[]) => void;
  showRecentContacts?: boolean;
  showFavorites?: boolean;
  enableSearch?: boolean;
  filterByCategory?: Array<'family' | 'friends' | 'business' | 'other'>;
  className?: string;
}

const ContactPickerModal: React.FC<ContactPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectContact,
  contacts,
  title = 'Select Contact',
  allowMultiSelect = false,
  selectedContacts = [],
  onSelectMultiple,
  showRecentContacts = true,
  showFavorites = true,
  enableSearch = true,
  filterByCategory,
  className = ''
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<Contact[]>(selectedContacts);
  const [activeTab, setActiveTab] = useState<'all' | 'recent' | 'favorites'>('all');

  const getContactInitials = (name: string): string => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const getCategoryIcon = (category?: string): string => {
    switch (category) {
      case 'family': return '👨‍👩‍👧‍👦';
      case 'friends': return '👥';
      case 'business': return '💼';
      default: return '👤';
    }
  };

  const filteredContacts = useMemo(() => {
    let filtered = [...contacts];

    // Filter by category if specified
    if (filterByCategory && filterByCategory.length > 0) {
      filtered = filtered.filter(contact => 
        contact.category && filterByCategory.includes(contact.category)
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(contact =>
        contact.name.toLowerCase().includes(query) ||
        contact.email?.toLowerCase().includes(query) ||
        contact.phone?.includes(query)
      );
    }

    // Filter by active tab
    switch (activeTab) {
      case 'recent':
        filtered = filtered.filter(contact => contact.lastTransactionDate);
        filtered.sort((a, b) => {
          const dateA = new Date(a.lastTransactionDate || 0);
          const dateB = new Date(b.lastTransactionDate || 0);
          return dateB.getTime() - dateA.getTime();
        });
        break;
      case 'favorites':
        filtered = filtered.filter(contact => contact.isFrequent);
        break;
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [contacts, searchQuery, activeTab, filterByCategory]);

  const groupedContacts = useMemo(() => {
    if (activeTab !== 'all' || searchQuery.trim()) {
      return [{ title: '', contacts: filteredContacts }];
    }

    const groups: ContactGroup[] = [];
    const contactsByLetter: Record<string, Contact[]> = {};

    filteredContacts.forEach(contact => {
      const firstLetter = contact.name.charAt(0).toUpperCase();
      if (!contactsByLetter[firstLetter]) {
        contactsByLetter[firstLetter] = [];
      }
      contactsByLetter[firstLetter].push(contact);
    });

    Object.keys(contactsByLetter)
      .sort()
      .forEach(letter => {
        groups.push({
          title: letter,
          contacts: contactsByLetter[letter]
        });
      });

    return groups;
  }, [filteredContacts, activeTab, searchQuery]);

  const handleContactSelect = (contact: Contact) => {
    if (allowMultiSelect) {
      const isSelected = selectedItems.some(item => item.id === contact.id);
      const newSelection = isSelected
        ? selectedItems.filter(item => item.id !== contact.id)
        : [...selectedItems, contact];
      
      setSelectedItems(newSelection);
    } else {
      onSelectContact(contact);
      onClose();
    }
  };

  const handleConfirmSelection = () => {
    if (allowMultiSelect && onSelectMultiple) {
      onSelectMultiple(selectedItems);
      onClose();
    }
  };

  const isContactSelected = (contact: Contact): boolean => {
    return selectedItems.some(item => item.id === contact.id);
  };

  const formatLastTransaction = (date?: string): string => {
    if (!date) return '';
    
    const transactionDate = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - transactionDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  if (!isOpen) return null;

  return (
    <div className={`contact-picker-modal-overlay ${className}`} onClick={onClose}>
      <div className="contact-picker-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            <span className="contacts-icon">📇</span>
            {title}
          </h2>
          <button 
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close contact picker"
          >
            ✕
          </button>
        </div>

        {enableSearch && (
          <div className="search-section">
            <div className="search-input-container">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search contacts..."
                className="search-input"
              />
              {searchQuery && (
                <button
                  className="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        )}

        <div className="contact-tabs">
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Contacts
          </button>
          {showRecentContacts && (
            <button
              className={`tab-btn ${activeTab === 'recent' ? 'active' : ''}`}
              onClick={() => setActiveTab('recent')}
            >
              Recent
            </button>
          )}
          {showFavorites && (
            <button
              className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              Favorites
            </button>
          )}
        </div>

        <div className="contacts-container">
          {filteredContacts.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📪</span>
              <h3 className="empty-title">
                {searchQuery ? 'No contacts found' : 'No contacts available'}
              </h3>
              <p className="empty-description">
                {searchQuery 
                  ? 'Try adjusting your search terms'
                  : 'Add contacts to start sending money'
                }
              </p>
            </div>
          ) : (
            <div className="contacts-list">
              {groupedContacts.map((group, groupIndex) => (
                <div key={groupIndex} className="contact-group">
                  {group.title && (
                    <div className="group-header">
                      <h4 className="group-title">{group.title}</h4>
                    </div>
                  )}
                  
                  {group.contacts.map((contact) => (
                    <div
                      key={contact.id}
                      className={`contact-item ${isContactSelected(contact) ? 'selected' : ''}`}
                      onClick={() => handleContactSelect(contact)}
                    >
                      <div className="contact-avatar">
                        {contact.avatar ? (
                          <img 
                            src={contact.avatar} 
                            alt={contact.name}
                            className="avatar-image"
                          />
                        ) : (
                          <div className="avatar-initials">
                            {getContactInitials(contact.name)}
                          </div>
                        )}
                        
                        {contact.category && (
                          <span className="category-badge">
                            {getCategoryIcon(contact.category)}
                          </span>
                        )}
                      </div>

                      <div className="contact-info">
                        <div className="contact-name">
                          {contact.name}
                          {contact.isFrequent && (
                            <span className="frequent-badge">⭐</span>
                          )}
                        </div>
                        
                        <div className="contact-details">
                          {contact.email && (
                            <div className="contact-email">{contact.email}</div>
                          )}
                          {contact.phone && (
                            <div className="contact-phone">{contact.phone}</div>
                          )}
                          {contact.lastTransactionDate && (
                            <div className="last-transaction">
                              Last transaction: {formatLastTransaction(contact.lastTransactionDate)}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="contact-actions">
                        {contact.totalTransactions && contact.totalTransactions > 0 && (
                          <div className="transaction-count">
                            {contact.totalTransactions} transactions
                          </div>
                        )}
                        
                        {allowMultiSelect ? (
                          <div className={`checkbox ${isContactSelected(contact) ? 'checked' : ''}`}>
                            {isContactSelected(contact) && <span className="checkmark">✓</span>}
                          </div>
                        ) : (
                          <span className="select-icon">→</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-actions">
          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>
          
          {allowMultiSelect ? (
            <button
              className="confirm-btn"
              onClick={handleConfirmSelection}
              disabled={selectedItems.length === 0}
            >
              Select {selectedItems.length > 0 ? `${selectedItems.length} ` : ''}Contact{selectedItems.length !== 1 ? 's' : ''}
            </button>
          ) : (
            <button
              className="add-contact-btn"
              onClick={() => {
                // Could trigger add new contact flow
                console.log('Add new contact requested');
              }}
            >
              Add New Contact
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPickerModal;
