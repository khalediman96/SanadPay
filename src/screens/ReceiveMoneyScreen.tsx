/* src/screens/ReceiveMoneyScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrCode, Copy, Share, DollarSign, Users, MessageCircle } from 'lucide-react';
import { Header } from '../components/common/Header';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useAuthStore } from '../store/authStore';

export const ReceiveMoneyScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [requestAmount, setRequestAmount] = useState('');
  const [requestNote, setRequestNote] = useState('');
  const [showQRCode, setShowQRCode] = useState(false);
  const [activeTab, setActiveTab] = useState<'receive' | 'request'>('receive');

  // Generate QR code data (in real app, this would be a proper payment URL)
  const qrCodeData = `walletplus://pay/${user?.id}${requestAmount ? `?amount=${requestAmount}` : ''}${requestNote ? `&note=${encodeURIComponent(requestNote)}` : ''}`;
  
  // Generate shareable link
  const shareableLink = `https://walletplus.app/pay/${user?.id}${requestAmount ? `?amount=${requestAmount}` : ''}`;

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      // In real app, show toast notification
      console.log(`${type} copied to clipboard`);
    });
  };

  const shareLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Send me money via WalletPlus',
          text: requestAmount 
            ? `Send me $${requestAmount}${requestNote ? ` for ${requestNote}` : ''} via WalletPlus`
            : 'Send me money via WalletPlus',
          url: shareableLink
        });
      } catch {
        console.log('Share cancelled');
      }
    } else {
      copyToClipboard(shareableLink, 'Link');
    }
  };

  const requestMethods = [
    {
      icon: MessageCircle,
      title: 'Text Message',
      description: 'Send request via SMS',
      action: () => console.log('Send SMS request')
    },
    {
      icon: Users,
      title: 'From Contacts',
      description: 'Request from your contacts',
      action: () => navigate('/contacts')
    },
    {
      icon: Share,
      title: 'Share Link',
      description: 'Share payment link',
      action: shareLink
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Receive Money"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Tab Selector */}
        <div className="flex bg-white dark:bg-gray-800 rounded-2xl p-1 shadow-sm">
          <button
            onClick={() => setActiveTab('receive')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'receive'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Receive Money
          </button>
          <button
            onClick={() => setActiveTab('request')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'request'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Request Money
          </button>
        </div>

        {activeTab === 'receive' ? (
          <>
            {/* Your Payment Info */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Your Payment Information
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">WalletPlus ID</p>
                    <p className="font-medium text-gray-900 dark:text-white">@{user?.email?.split('@')[0]}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(`@${user?.email?.split('@')[0]}`, 'WalletPlus ID')}
                  >
                    <Copy size={16} />
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                    <p className="font-medium text-gray-900 dark:text-white">{user?.email}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(user?.email || '', 'Email')}
                  >
                    <Copy size={16} />
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                    <p className="font-medium text-gray-900 dark:text-white">+1 (555) 123-4567</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard('+1 (555) 123-4567', 'Phone')}
                  >
                    <Copy size={16} />
                  </Button>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  QR Code
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowQRCode(!showQRCode)}
                >
                  {showQRCode ? 'Hide' : 'Show'} QR
                </Button>
              </div>

              {showQRCode && (
                <div className="text-center">
                  {/* QR Code Placeholder - in real app, use a QR code library */}
                  <div className="w-48 h-48 mx-auto bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mb-4">
                    <QrCode size={64} className="text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Anyone can scan this code to send you money
                  </p>
                  <div className="flex space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(qrCodeData, 'QR Code data')}
                      className="flex-1"
                    >
                      <Copy size={16} className="mr-2" />
                      Copy
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={shareLink}
                      className="flex-1"
                    >
                      <Share size={16} className="mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Request Money Form */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Request Money
              </h3>

              <Input
                type="number"
                label="Amount (Optional)"
                placeholder="0.00"
                value={requestAmount}
                onChange={(e) => setRequestAmount(e.target.value)}
                leftIcon={<DollarSign size={20} />}
              />

              <Input
                type="text"
                label="What's this for? (Optional)"
                placeholder="Dinner, rent, etc."
                value={requestNote}
                onChange={(e) => setRequestNote(e.target.value)}
              />

              {/* Generated Link Preview */}
              {(requestAmount || requestNote) && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <p className="text-sm text-blue-800 dark:text-blue-300 mb-2">
                    Request Preview:
                  </p>
                  <p className="text-blue-900 dark:text-blue-200 font-medium">
                    {requestAmount && `Send me $${requestAmount}`}
                    {requestAmount && requestNote && ' '}
                    {requestNote && `for ${requestNote}`}
                    {!requestAmount && !requestNote && 'Send me money'}
                  </p>
                </div>
              )}

              {/* Submit Request Button */}
              <Button
                onClick={() => {
                  // In real app, this would create and send the request
                  console.log('Submitting money request:', {
                    amount: requestAmount,
                    note: requestNote,
                    requesterId: user?.id
                  });
                  // Show success message and navigate or clear form
                  alert(`Money request ${requestAmount ? `for $${requestAmount}` : ''} has been created!`);
                }}
                className="w-full"
                disabled={!requestAmount && !requestNote}
              >
                Create Money Request
              </Button>
            </div>

            {/* Request Methods */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Send Request
              </h3>
              
              <div className="space-y-3">
                {requestMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={index}
                      onClick={method.action}
                      className="w-full bg-white dark:bg-gray-800 rounded-2xl p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                          <Icon size={20} className="text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="flex-1 text-left">
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {method.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {method.description}
                          </p>
                        </div>
                        <span className="text-gray-400">&gt;</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Share */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quick Share
              </h3>
              
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Share this link:</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 break-all mb-3">
                    {shareableLink}
                  </p>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(shareableLink, 'Link')}
                      className="flex-1"
                    >
                      <Copy size={16} className="mr-2" />
                      Copy Link
                    </Button>
                    <Button
                      size="sm"
                      onClick={shareLink}
                      className="flex-1"
                    >
                      <Share size={16} className="mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
