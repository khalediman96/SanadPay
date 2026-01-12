import React from 'react';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  color?: string;
  backgroundColor?: string;
  onClick: () => void;
  disabled?: boolean;
  badge?: number;
}

interface QuickActionCardProps {
  title?: string;
  actions: QuickAction[];
  columns?: 2 | 3 | 4;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const QuickActionCard: React.FC<QuickActionCardProps> = ({
  title = 'Quick Actions',
  actions,
  columns = 3,
  size = 'medium',
  className = ''
}) => {
  const sizeClasses = {
    small: 'quick-action-small',
    medium: 'quick-action-medium',
    large: 'quick-action-large'
  };

  const gridColumns = {
    2: 'quick-action-grid-2',
    3: 'quick-action-grid-3',
    4: 'quick-action-grid-4'
  };

  return (
    <div className={`quick-action-card ${className}`}>
      {title && (
        <div className="quick-action-header">
          <h3 className="quick-action-title">{title}</h3>
        </div>
      )}

      <div className={`quick-action-grid ${gridColumns[columns]}`}>
        {actions.map((action) => (
          <button
            key={action.id}
            className={`
              quick-action-button 
              ${sizeClasses[size]}
              ${action.disabled ? 'quick-action-disabled' : ''}
            `}
            onClick={action.onClick}
            disabled={action.disabled}
            style={{
              color: action.color,
              backgroundColor: action.backgroundColor
            }}
          >
            <div className="quick-action-icon-wrapper">
              <span className="quick-action-icon">{action.icon}</span>
              {action.badge && action.badge > 0 && (
                <span className="quick-action-badge">
                  {action.badge > 99 ? '99+' : action.badge}
                </span>
              )}
            </div>
            
            <span className="quick-action-label">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActionCard;
