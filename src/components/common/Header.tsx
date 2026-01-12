/* src/components/common/Header.tsx */
import React from 'react';
import { Menu, Bell, ArrowLeft, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title: string;
  showMenu?: boolean;
  showNotifications?: boolean;
  showChat?: boolean;
  showBack?: boolean;
  onMenuClick?: () => void;
  onBackClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showMenu = true,
  showNotifications = true,
  showChat = true,
  showBack = false,
  onMenuClick,
  onBackClick
}) => {
  const navigate = useNavigate();

  const handleNotificationClick = () => {
    navigate('/notifications');
  };

  const handleChatClick = () => {
    navigate('/chat');
  };
  return (
    <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-900">
      {/* Left side */}
      {showBack ? (
        <button onClick={onBackClick} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
          <ArrowLeft size={20} className="text-gray-700 dark:text-gray-300" />
        </button>
      ) : showMenu ? (
        <button onClick={onMenuClick} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
          <Menu size={20} className="text-gray-700 dark:text-gray-300" />
        </button>
      ) : (
        <div className="w-10" />
      )}
      
      {/* Center title */}
      <h1 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h1>
      
      {/* Right side */}
      {(showChat || showNotifications) ? (
        <div className="flex items-center space-x-2">
          {/* Chat Icon */}
          {showChat && (
            <div className="relative">
              <button 
                onClick={handleChatClick}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <MessageCircle size={20} className="text-gray-700 dark:text-gray-300" />
              </button>
              {/* Unread message indicator */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          )}
          
          {/* Notification Icon */}
          {showNotifications && (
            <div className="relative">
              <button 
                onClick={handleNotificationClick}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <Bell size={20} className="text-gray-700 dark:text-gray-300" />
              </button>
              {/* Notification indicator */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </div>
          )}
        </div>
      ) : (
        <div className="w-10" />
      )}
    </header>
  );
};