import React from 'react';

interface DigitalWallet {
  id: string;
  type: 'apple_pay' | 'google_pay' | 'samsung_pay' | 'paypal' | 'venmo' | 'cashapp' | 'other';
  name: string;
  email?: string;
  phoneNumber?: string;
  isConnected: boolean;
  isDefault?: boolean;
  balance?: number;
  currency?: string;
  lastUsed?: Date;
}

interface DigitalWalletCardProps {
  wallet: DigitalWallet;
  onConnect?: (walletId: string) => void;
  onDisconnect?: (walletId: string) => void;
  onSetDefault?: (walletId: string) => void;
  onUse?: (walletId: string) => void;
  showBalance?: boolean;
  className?: string;
}

const DigitalWalletCard: React.FC<DigitalWalletCardProps> = ({
  wallet,
  onConnect,
  onDisconnect,
  onSetDefault,
  onUse,
  showBalance = true,
  className = ''
}) => {
  const getWalletIcon = () => {
    const icons = {
      apple_pay: '🍎',
      google_pay: '🟢',
      samsung_pay: '📱',
      paypal: '💙',
      venmo: '💚',
      cashapp: '💸',
      other: '💳'
    };
    return icons[wallet.type];
  };

  const getWalletColor = () => {
    const colors = {
      apple_pay: '#000000',
      google_pay: '#4285f4',
      samsung_pay: '#1428a0',
      paypal: '#0070ba',
      venmo: '#3d95ce',
      cashapp: '#00d632',
      other: '#666666'
    };
    return colors[wallet.type];
  };

  const formatBalance = (amount: number, currency: string = '$'): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency === '$' ? 'USD' : 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatLastUsed = (date: Date): string => {
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  const handleConnect = () => {
    if (onConnect) {
      onConnect(wallet.id);
    }
  };

  const handleDisconnect = () => {
    if (onDisconnect) {
      onDisconnect(wallet.id);
    }
  };

  const handleSetDefault = () => {
    if (onSetDefault && wallet.isConnected) {
      onSetDefault(wallet.id);
    }
  };

  const handleUse = () => {
    if (onUse && wallet.isConnected) {
      onUse(wallet.id);
    }
  };

  return (
    <div 
      className={`
        digital-wallet-card 
        ${wallet.isConnected ? 'wallet-connected' : 'wallet-disconnected'}
        ${wallet.isDefault ? 'wallet-default' : ''}
        ${className}
      `}
      style={{ borderColor: getWalletColor() }}
    >
      <div className="wallet-header">
        <div className="wallet-info">
          <div className="wallet-icon-wrapper">
            <span 
              className="wallet-icon"
              style={{ color: getWalletColor() }}
            >
              {getWalletIcon()}
            </span>
          </div>
          
          <div className="wallet-details">
            <h4 className="wallet-name">{wallet.name}</h4>
            {wallet.email && (
              <span className="wallet-email">{wallet.email}</span>
            )}
            {wallet.phoneNumber && !wallet.email && (
              <span className="wallet-phone">{wallet.phoneNumber}</span>
            )}
          </div>
        </div>

        <div className="wallet-status">
          {wallet.isDefault && (
            <span className="default-badge">Default</span>
          )}
          <span className={`connection-status ${wallet.isConnected ? 'connected' : 'disconnected'}`}>
            {wallet.isConnected ? '🟢 Connected' : '🔴 Not Connected'}
          </span>
        </div>
      </div>

      {wallet.isConnected && (
        <div className="wallet-content">
          {showBalance && wallet.balance !== undefined && (
            <div className="wallet-balance">
              <span className="balance-label">Balance</span>
              <span className="balance-amount">
                {formatBalance(wallet.balance, wallet.currency)}
              </span>
            </div>
          )}

          {wallet.lastUsed && (
            <div className="wallet-last-used">
              <span className="last-used-label">Last used</span>
              <span className="last-used-date">
                {formatLastUsed(wallet.lastUsed)}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="wallet-actions">
        {!wallet.isConnected ? (
          <button 
            className="wallet-action-button primary"
            onClick={handleConnect}
          >
            Connect
          </button>
        ) : (
          <>
            {onUse && (
              <button 
                className="wallet-action-button primary"
                onClick={handleUse}
              >
                Use
              </button>
            )}
            
            {!wallet.isDefault && onSetDefault && (
              <button 
                className="wallet-action-button secondary"
                onClick={handleSetDefault}
              >
                Set Default
              </button>
            )}
            
            {onDisconnect && (
              <button 
                className="wallet-action-button danger"
                onClick={handleDisconnect}
              >
                Disconnect
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DigitalWalletCard;
