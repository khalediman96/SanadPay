import React from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
  id?: string;
}

const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  disabled = false,
  label,
  description,
  size = 'medium',
  color = 'primary',
  className = '',
  id
}) => {
  const toggleId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      onChange(e.target.checked);
    }
  };

  const sizeClasses = {
    small: 'toggle-small',
    medium: 'toggle-medium',
    large: 'toggle-large'
  };

  const colorClasses = {
    primary: 'toggle-primary',
    success: 'toggle-success',
    warning: 'toggle-warning',
    danger: 'toggle-danger'
  };

  return (
    <div className={`toggle-wrapper ${className}`}>
      <div className="toggle-control">
        <input
          type="checkbox"
          id={toggleId}
          className="toggle-input"
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
        />
        
        <label 
          htmlFor={toggleId}
          className={`
            toggle-label 
            ${sizeClasses[size]} 
            ${colorClasses[color]}
            ${checked ? 'toggle-checked' : 'toggle-unchecked'}
            ${disabled ? 'toggle-disabled' : ''}
          `}
        >
          <span className="toggle-slider" />
        </label>
      </div>
      
      {(label || description) && (
        <div className="toggle-text">
          {label && (
            <label 
              htmlFor={toggleId}
              className={`toggle-text-label ${disabled ? 'toggle-text-disabled' : ''}`}
            >
              {label}
            </label>
          )}
          {description && (
            <span className={`toggle-description ${disabled ? 'toggle-text-disabled' : ''}`}>
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Toggle;
