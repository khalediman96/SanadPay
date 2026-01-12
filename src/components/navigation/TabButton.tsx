import React from 'react';

interface TabButtonProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  isActive?: boolean;
  badge?: number;
  disabled?: boolean;
  onClick?: (id: string) => void;
  variant?: 'bottom' | 'top' | 'side';
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const TabButton: React.FC<TabButtonProps> = ({
  id,
  label,
  icon,
  isActive = false,
  badge,
  disabled = false,
  onClick,
  variant = 'bottom',
  size = 'medium',
  className = ''
}) => {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick(id);
    }
  };

  const variantClasses = {
    bottom: 'tab-button-bottom',
    top: 'tab-button-top',
    side: 'tab-button-side'
  };

  const sizeClasses = {
    small: 'tab-button-small',
    medium: 'tab-button-medium',
    large: 'tab-button-large'
  };

  const baseClasses = [
    'tab-button',
    variantClasses[variant],
    sizeClasses[size],
    isActive ? 'tab-button-active' : 'tab-button-inactive',
    disabled ? 'tab-button-disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={baseClasses}
      onClick={handleClick}
      disabled={disabled}
      aria-label={label}
      aria-selected={isActive}
      role="tab"
    >
      <div className="tab-button-content">
        <div className="tab-button-icon-wrapper">
          <span className="tab-button-icon">{icon}</span>
          {badge && badge > 0 && (
            <span className="tab-button-badge">
              {badge > 99 ? '99+' : badge}
            </span>
          )}
        </div>
        
        {variant !== 'side' && (
          <span className="tab-button-label">{label}</span>
        )}
        
        {variant === 'side' && (
          <div className="tab-button-side-content">
            <span className="tab-button-label">{label}</span>
          </div>
        )}
      </div>

      {/* Active indicator */}
      {isActive && (
        <div className={`
          tab-button-indicator
          ${variant === 'bottom' ? 'tab-button-indicator-bottom' : ''}
          ${variant === 'top' ? 'tab-button-indicator-top' : ''}
          ${variant === 'side' ? 'tab-button-indicator-side' : ''}
        `} />
      )}
    </button>
  );
};

export default TabButton;
