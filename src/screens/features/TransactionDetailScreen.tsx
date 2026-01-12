/* src/screens/features/TransactionDetailScreen.tsx */
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Copy, 
  Share, 
  Receipt, 
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { useTransactionStore } from '../../store/transactionStore';

export const TransactionDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { transactions } = useTransactionStore();
  const [showRawData, setShowRawData] = useState(false);

  // Find transaction by ID
  const transaction = transactions.find(t => t.id === id);

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
        <Header
          title="Transaction Not Found"
          showBack
          onBackClick={() => navigate(-1)}
          showMenu={false}
        />
        <div className="px-4 py-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm text-center">
            <AlertCircle size={48} className="mx-auto mb-4 text-red-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Transaction Not Found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              The transaction you're looking for doesn't exist.
            </p>
            <Button onClick={() => navigate('/history')}>
              View All Transactions
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const getStatusIcon = () => {
    switch (transaction.status) {
      case 'completed':
        return <CheckCircle className="text-green-500" size={24} />;
      case 'pending':
        return <Clock className="text-yellow-500" size={24} />;
      case 'failed':
        return <AlertCircle className="text-red-500" size={24} />;
      default:
        return <Clock className="text-gray-500" size={24} />;
    }
  };

  const getStatusColor = () => {
    switch (transaction.status) {
      case 'completed':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'failed':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getTransactionIcon = () => {
    if (transaction.amount < 0) {
      return <ArrowUpRight size={24} className="text-red-600 dark:text-red-400" />;
    } else {
      return <ArrowDownLeft size={24} className="text-green-600 dark:text-green-400" />;
    }
  };

  const getTransactionType = () => {
    switch (transaction.type) {
      case 'payment':
        return transaction.amount < 0 ? 'Payment to' : 'Payment from';
      case 'transfer':
        return transaction.amount < 0 ? 'Transfer to' : 'Transfer from';
      case 'deposit':
        return 'Deposit from';
      default:
        return 'Transaction with';
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      console.log(`${label} copied to clipboard`);
      // In real app, show toast notification
    });
  };

  const shareTransaction = async () => {
    const shareData = {
      title: 'Transaction Receipt',
      text: `${getTransactionType()} ${transaction.merchant} - $${Math.abs(transaction.amount).toFixed(2)}`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        console.log('Share cancelled');
      }
    } else {
      copyToClipboard(window.location.href, 'Transaction link');
    }
  };

  const detailSections = [
    {
      title: 'Transaction Details',
      items: [
        {
          label: 'Transaction ID',
          value: transaction.id,
          copyable: true
        },
        {
          label: 'Date & Time',
          value: `${formatDate(transaction.date)} at ${formatTime(transaction.date)}`
        },
        {
          label: 'Status',
          value: transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1),
          badge: true
        },
        {
          label: 'Amount',
          value: `$${Math.abs(transaction.amount).toFixed(2)}`
        },
        {
          label: 'Type',
          value: transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)
        },
        {
          label: 'Category',
          value: transaction.category
        }
      ]
    },
    {
      title: 'Merchant/Recipient',
      items: [
        {
          label: 'Name',
          value: transaction.merchant
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Transaction Details"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Transaction Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
              {getTransactionIcon()}
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)}
            </h2>
            
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {getTransactionType()} {transaction.merchant}
            </p>

            <div className="flex items-center justify-center space-x-2">
              {getStatusIcon()}
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(transaction.id, 'Transaction ID')}
            >
              <Copy size={16} className="mr-2" />
              Copy ID
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={shareTransaction}
            >
              <Share size={16} className="mr-2" />
              Share
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => console.log('Download receipt')}
            >
              <Receipt size={16} className="mr-2" />
              Receipt
            </Button>
          </div>
        </div>

        {/* Description */}
        {transaction.description && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Description
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {transaction.description}
            </p>
          </div>
        )}

        {/* Detail Sections */}
        {detailSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {section.title}
              </h3>
            </div>
            
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="px-6 py-4 flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    {item.label}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    {item.badge ? (
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
                        {item.value}
                      </span>
                    ) : (
                      <span className="text-gray-900 dark:text-white font-medium">
                        {item.value}
                      </span>
                    )}
                    
                    {item.copyable && (
                      <button
                        onClick={() => copyToClipboard(item.value, item.label)}
                        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <Copy size={14} className="text-gray-400" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Transaction Actions */}
        {transaction.status === 'completed' && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Actions
            </h3>
            
            <div className="space-y-3">
              {transaction.type === 'transfer' && transaction.amount > 0 && (
                <Button
                  variant="outline"
                  onClick={() => navigate('/send', { 
                    state: { recipient: { name: transaction.merchant } }
                  })}
                  className="w-full justify-start"
                >
                  <ArrowUpRight size={16} className="mr-3" />
                  Send money back to {transaction.merchant}
                </Button>
              )}
              
              <Button
                variant="outline"
                onClick={() => console.log('Report issue')}
                className="w-full justify-start"
              >
                <AlertCircle size={16} className="mr-3" />
                Report an issue
              </Button>
              
              <Button
                variant="ghost"
                onClick={() => setShowRawData(!showRawData)}
                className="w-full justify-start text-gray-500"
              >
                {showRawData ? 'Hide' : 'Show'} raw transaction data
              </Button>
            </div>
          </div>
        )}

        {/* Raw Data (for debugging) */}
        {showRawData && (
          <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-4">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">
              Raw Transaction Data
            </h4>
            <pre className="text-xs text-gray-600 dark:text-gray-400 overflow-auto">
              {JSON.stringify(transaction, null, 2)}
            </pre>
          </div>
        )}

        {/* Support */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4">
          <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">
            Need Help?
          </h4>
          <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
            If you have questions about this transaction, our support team is here to help.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/help')}
          >
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
};
