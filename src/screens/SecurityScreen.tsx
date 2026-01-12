/* src/screens/SecurityScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Smartphone, Key, AlertTriangle, CheckCircle } from 'lucide-react';
import { Header } from '../components/common/Header';
import Toggle from '../components/common/Toggle';
import { Button } from '../components/common/Button';
import SecurityModal from '../components/modals/SecurityModal';

interface SecurityAction {
  id: string;
  type: 'pin_verification' | 'biometric_verification' | 'password_change' | 'account_deletion' | 'device_authorization' | 'transaction_approval' | 'settings_change';
  title: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high';
  confirmationMessage?: string;
  icon: string;
}

export const SecurityScreen: React.FC = () => {
  const navigate = useNavigate();
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [autoLockEnabled, setAutoLockEnabled] = useState(true);
  const [transactionAlertsEnabled, setTransactionAlertsEnabled] = useState(true);
  const [loginAlertsEnabled, setLoginAlertsEnabled] = useState(true);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [selectedAction, setSelectedAction] = useState<SecurityAction | null>(null);
  const securityActions: SecurityAction[] = [
    {
      id: 'enable_2fa',
      type: 'device_authorization',
      title: 'Enable Two-Factor Authentication',
      description: 'Add an extra layer of security to your account',
      riskLevel: 'low',
      icon: 'smartphone'
    },
    {
      id: 'change_pin',
      type: 'pin_verification',
      title: 'Change Security PIN',
      description: 'Update your 6-digit security PIN',
      riskLevel: 'medium',
      confirmationMessage: 'You will need to remember your new PIN to access your account.',
      icon: 'key'
    },
    {
      id: 'change_password',
      type: 'password_change',
      title: 'Change Password',
      description: 'Update your account password',
      riskLevel: 'medium',
      confirmationMessage: 'Make sure to use a strong, unique password.',
      icon: 'key'
    },
    {
      id: 'lock_account',
      type: 'account_deletion',
      title: 'Lock Account Temporarily',
      description: 'Temporarily disable all account access',
      riskLevel: 'high',
      confirmationMessage: 'This will prevent all access to your account until you contact support.',
      icon: 'shield'
    }
  ];

  const recentActivity = [
    {
      id: '1',
      action: 'Login',
      device: 'iPhone 14 Pro',
      location: 'New York, NY',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      status: 'success'
    },
    {
      id: '2',
      action: 'Password Changed',
      device: 'MacBook Pro',
      location: 'New York, NY',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      status: 'success'
    },
    {
      id: '3',
      action: 'Failed Login Attempt',
      device: 'Unknown Device',
      location: 'Los Angeles, CA',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
      status: 'warning'
    }
  ];

  const formatTime = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const handleSecurityAction = (action: SecurityAction) => {
    setSelectedAction(action);
    setShowSecurityModal(true);
  };

  const handleSecurityConfirm = () => {
    if (selectedAction) {
      // Handle the security action based on type
      switch (selectedAction.type) {
        case 'device_authorization':
          setTwoFactorEnabled(true);
          break;
        case 'pin_verification':
          console.log('Change PIN');
          break;
        case 'password_change':
          console.log('Change Password');
          break;
        case 'account_deletion':
          console.log('Lock Account');
          break;
      }
    }
    setShowSecurityModal(false);
    setSelectedAction(null);
  };

  const getActivityIcon = (action: string, status: string) => {
    if (status === 'warning') return <AlertTriangle className="text-red-500" size={16} />;
    if (action === 'Login') return <Smartphone className="text-green-500" size={16} />;
    if (action.includes('Password')) return <Key className="text-blue-500" size={16} />;
    return <CheckCircle className="text-green-500" size={16} />;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Security"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Security Score */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Security Score
            </h3>
            <div className="flex items-center space-x-2">
              <Shield className="text-green-500" size={20} />
              <span className="text-2xl font-bold text-green-500">85</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">/100</span>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4">
            <div className="bg-green-500 h-3 rounded-full" style={{ width: '85%' }}></div>
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Good security! Enable two-factor authentication to improve your score.
          </p>
        </div>

        {/* Quick Security Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Security Features
          </h3>

          <div className="space-y-4">
            <Toggle
              checked={biometricEnabled}
              onChange={setBiometricEnabled}
              label="Biometric Login"
              description="Use fingerprint or face ID to sign in"
              color="primary"
            />

            <Toggle
              checked={twoFactorEnabled}
              onChange={setTwoFactorEnabled}
              label="Two-Factor Authentication"
              description="Add extra security with SMS or authenticator app"
              color="primary"
            />

            <Toggle
              checked={autoLockEnabled}
              onChange={setAutoLockEnabled}
              label="Auto-Lock"
              description="Automatically lock app after 5 minutes of inactivity"
              color="primary"
            />

            <Toggle
              checked={transactionAlertsEnabled}
              onChange={setTransactionAlertsEnabled}
              label="Transaction Alerts"
              description="Get notified of all account transactions"
              color="primary"
            />

            <Toggle
              checked={loginAlertsEnabled}
              onChange={setLoginAlertsEnabled}
              label="Login Alerts"
              description="Get notified when someone signs into your account"
              color="primary"
            />
          </div>
        </div>

        {/* Security Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Security Actions
          </h3>
          
          <div className="space-y-3">
            {securityActions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleSecurityAction(action)}
                className="w-full p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    {action.icon === 'smartphone' && <Smartphone className="text-blue-500" size={20} />}
                    {action.icon === 'key' && <Key className="text-yellow-500" size={20} />}
                    {action.icon === 'shield' && <Shield className="text-red-500" size={20} />}
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {action.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {action.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${
                      action.riskLevel === 'low' ? 'bg-green-500' :
                      action.riskLevel === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></span>
                    <span className="text-gray-400">&gt;</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Security Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Activity
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => console.log('View all activity')}
            >
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getActivityIcon(activity.action, activity.status)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                      {activity.action}
                    </h4>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatTime(activity.timestamp)}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {activity.device} • {activity.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Actions */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="text-red-500 flex-shrink-0 mt-1" size={20} />
            <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-900 dark:text-red-300 mb-2">
                  Emergency Security
                </h3>
                <p className="text-sm text-red-700 dark:text-red-400 mb-4">
                  If you suspect unauthorized access, take immediate action to secure your account.
                </p>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSecurityAction({
                      id: 'lock_account',
                      type: 'account_deletion',
                      title: 'Lock Account',
                      description: 'Immediately lock your account',
                      riskLevel: 'high',
                      confirmationMessage: 'This will prevent all access to your account until you contact support.',
                      icon: 'shield'
                    })}
                  >
                    Lock My Account
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => console.log('Contact support')}
                  >
                    Contact Support
                  </Button>
                </div>
              </div>
            </div>
        </div>
      </div>

      {/* Security Modal */}
      {showSecurityModal && selectedAction && (
        <SecurityModal
          isOpen={showSecurityModal}
          onClose={() => setShowSecurityModal(false)}
          onConfirm={handleSecurityConfirm}
          onCancel={() => setShowSecurityModal(false)}
          action={selectedAction}
        />
      )}
    </div>
  );
};
