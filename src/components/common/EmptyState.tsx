import React from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  illustration?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  illustration,
  action,
  className = ''
}) => {
  const defaultIllustration = (
    <div className="empty-state-default-icon">
      📭
    </div>
  );

  return (
    <div className={`empty-state ${className}`}>
      <div className="empty-state-illustration">
        {illustration || defaultIllustration}
      </div>
      
      <div className="empty-state-content">
        <h3 className="empty-state-title">{title}</h3>
        
        {description && (
          <p className="empty-state-description">{description}</p>
        )}
        
        {action && (
          <button 
            className="empty-state-action"
            onClick={action.onClick}
          >
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
