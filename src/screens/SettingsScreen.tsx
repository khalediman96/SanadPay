/* src/screens/SettingsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Moon, 
  Sun, 
  Languages, 
  HelpCircle, 
  FileText, 
  LogOut,
  ChevronRight,
  Edit,
  Camera,
  Mail,
  Target,
  Gift
} from 'lucide-react';
import { Header } from '../components/common/Header';
import Toggle from '../components/common/Toggle';
import { Button } from '../components/common/Button';
import { useAuthStore } from '../store/authStore';
import { useTheme } from '../hooks/useTheme';

export const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { isDarkMode, toggleDarkMode } = useTheme();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const settingSections = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Profile Information',
          description: 'Update your personal details',
          onClick: () => console.log('Edit profile'),
          showChevron: true
        },
        {
          icon: Mail,
          label: 'Email & Phone',
          description: 'Manage contact information',
          onClick: () => console.log('Edit contact'),
          showChevron: true
        },
        {
          icon: CreditCard,
          label: 'Payment Methods',
          description: 'Manage cards and bank accounts',
          onClick: () => navigate('/wallet'),
          showChevron: true
        }
      ]
    },
    {
      title: 'Finance & Tools',
      items: [
        {
          icon: Target,
          label: 'Budget Setup',
          description: 'Manage spending categories',
          onClick: () => navigate('/budget'),
          showChevron: true
        },
        {
          icon: Gift,
          label: 'Rewards',
          description: 'View points and offers',
          onClick: () => navigate('/rewards'),
          showChevron: true
        }
      ]
    },
    {
      title: 'Security & Privacy',
      items: [
        {
          icon: Shield,
          label: 'Security Settings',
          description: 'PIN, biometrics, and more',
          onClick: () => navigate('/security'),
          showChevron: true
        }
      ]
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: isDarkMode ? Sun : Moon,
          label: 'Dark Mode',
          description: 'Toggle dark theme',
          component: (
            <Toggle
              checked={isDarkMode}
              onChange={toggleDarkMode}
              size="small"
            />
          )
        },
        {
          icon: Languages,
          label: 'Language',
          description: 'English (US)',
          onClick: () => console.log('Change language'),
          showChevron: true
        }
      ]
    },
    {
      title: 'Support & Legal',
      items: [
        {
          icon: HelpCircle,
          label: 'Help & Support',
          description: 'FAQ, contact support',
          onClick: () => navigate('/help'),
          showChevron: true
        },
        {
          icon: FileText,
          label: 'Terms of Service',
          description: 'Read our terms',
          onClick: () => console.log('Open terms'),
          showChevron: true
        },
        {
          icon: FileText,
          label: 'Privacy Policy',
          description: 'Read our privacy policy',
          onClick: () => console.log('Open privacy'),
          showChevron: true
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Settings"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Profile Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <User size={24} className="text-white" />
              </div>
              <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
                <Camera size={12} className="text-white" />
              </button>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {user?.name || 'User Name'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {user?.email || 'user@example.com'}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                Member since January 2024
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => console.log('Edit profile')}
            >
              <Edit size={16} />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${user?.balance?.toFixed(2) || '0.00'}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Balance</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">147</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Transactions</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">$2.4K</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">This Month</p>
            </div>
          </div>
        </div>

        {/* Notifications Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <Bell size={20} className="text-gray-600 dark:text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Notifications
            </h3>
          </div>

          <div className="space-y-4">
            <Toggle
              checked={notificationsEnabled}
              onChange={setNotificationsEnabled}
              label="Enable Notifications"
              description="Receive all app notifications"
            />

            {notificationsEnabled && (
              <div className="ml-4 space-y-4 border-l-2 border-gray-200 dark:border-gray-700 pl-4">
                <Toggle
                  checked={pushNotifications}
                  onChange={setPushNotifications}
                  label="Push Notifications"
                  description="Receive push notifications on this device"
                  size="small"
                />

                <Toggle
                  checked={emailNotifications}
                  onChange={setEmailNotifications}
                  label="Email Notifications"
                  description="Receive notifications via email"
                  size="small"
                />

                <Toggle
                  checked={transactionAlerts}
                  onChange={setTransactionAlerts}
                  label="Transaction Alerts"
                  description="Get notified of all account activity"
                  size="small"
                />

                <Toggle
                  checked={marketingEmails}
                  onChange={setMarketingEmails}
                  label="Marketing Emails"
                  description="Receive promotional offers and updates"
                  size="small"
                />
              </div>
            )}
          </div>
        </div>

        {/* Settings Sections */}
        {settingSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {section.title}
              </h3>
            </div>

            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <div key={itemIndex}>
                    {item.component ? (
                      <div className="px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Icon size={20} className="text-gray-600 dark:text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {item.label}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        {item.component}
                      </div>
                    ) : (
                      <button
                        onClick={item.onClick}
                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <Icon size={20} className="text-gray-600 dark:text-gray-400" />
                          <div className="text-left">
                            <p className="font-medium text-gray-900 dark:text-white">
                              {item.label}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        {item.showChevron && (
                          <ChevronRight size={16} className="text-gray-400" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* App Info */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm text-center">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            WalletPlus
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Version 1.0.0 (Build 100)
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">
            © 2024 WalletPlus. All rights reserved.
          </p>
        </div>

        {/* Logout Button */}
        <div className="pt-4">
          <Button
            variant="danger"
            onClick={handleLogout}
            className="w-full"
          >
            <LogOut size={16} className="mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};
