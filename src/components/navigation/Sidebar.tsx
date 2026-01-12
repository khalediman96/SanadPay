/* src/components/navigation/Sidebar.tsx */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, User, Settings, Shield, Gift, Star, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useTheme } from '../../hooks/useTheme';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MenuItem {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  path: string;
}

const menuItems: MenuItem[] = [
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: Shield, label: 'Security', path: '/security' },
  { icon: Gift, label: 'Rewards', path: '/rewards' },
  { icon: Star, label: 'Help & Support', path: '/help' }
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { isDarkMode, toggleDarkMode } = useTheme();

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div 
        className={`fixed top-0 left-0 h-full w-80 bg-white dark:bg-gray-900 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          {/* User Profile */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <User size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{user?.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
              </div>
            </div>
            <button onClick={onClose}>
              <X size={24} className="text-gray-500" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="space-y-4">
            {menuItems.map(({ icon: Icon, label, path }) => (
              <button
                key={path}
                onClick={() => handleNavigation(path)}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="text-gray-600 dark:text-gray-400">
                  <Icon size={20} />
                </div>
                <span className="text-gray-900 dark:text-white">{label}</span>
                <ChevronRight size={16} className="ml-auto text-gray-400" />
              </button>
            ))}
            
            {/* Dark Mode Toggle */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between p-3">
                <span className="text-gray-900 dark:text-white">Dark Mode</span>
                <button
                  onClick={toggleDarkMode}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    isDarkMode ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                >
                  <div 
                    className={`w-4 h-4 rounded-full bg-white transition-transform mt-1 ${
                      isDarkMode ? 'translate-x-7' : 'translate-x-1'
                    }`} 
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};