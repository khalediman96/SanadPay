/* src/components/navigation/BottomNavigation.tsx */
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Wallet, Send, History, Download } from 'lucide-react';

interface TabItem {
  key: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  path: string;
}

const tabs: TabItem[] = [
  { key: 'home', icon: Home, label: 'Home', path: '/' },
  { key: 'wallet', icon: Wallet, label: 'Wallet', path: '/wallet' },
  { key: 'send', icon: Send, label: 'Send', path: '/send' },
  { key: 'receive', icon: Download, label: 'Receive', path: '/receive' },
  { key: 'history', icon: History, label: 'History', path: '/history' }
];

export const BottomNavigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="flex justify-around items-center py-2 px-4 max-w-md mx-auto">
        {tabs.map(({ key, icon: Icon, label, path }) => {
          const isActive = location.pathname === path;
          
          return (
            <button
              key={key}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                isActive 
                  ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs mt-1">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};