import React, { useState, useEffect } from 'react';

interface SecurityAction {
  type: 'pin_verification' | 'biometric_verification' | 'password_change' | 'account_deletion' | 'device_authorization' | 'transaction_approval' | 'settings_change';
  title: string;
  description: string;
  icon: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  requiresPin?: boolean;
  requiresBiometric?: boolean;
  requiresPassword?: boolean;
  confirmationMessage?: string;
}

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (credentials: SecurityCredentials) => void;
  onCancel: () => void;
  action: SecurityAction;
  isLoading?: boolean;
  allowBiometricFallback?: boolean;
  maxAttempts?: number;
  lockoutDuration?: number; // in minutes
  className?: string;
}

interface SecurityCredentials {
  pin?: string;
  password?: string;
  biometricResult?: boolean;
  timestamp: number;
}

const SecurityModal: React.FC<SecurityModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  onCancel,
  action,
  isLoading = false,
  allowBiometricFallback = true,
  maxAttempts = 3,
  lockoutDuration = 5,
  className = ''
}) => {
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [lockoutTimeRemaining, setLockoutTimeRemaining] = useState(0);
  const [authMethod, setAuthMethod] = useState<'pin' | 'password' | 'biometric'>('pin');
  const [biometricStatus, setBiometricStatus] = useState<'idle' | 'scanning' | 'success' | 'failed'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);

  const getRiskLevelColor = (level: string): string => {
    switch (level) {
      case 'low': return '#22c55e';
      case 'medium': return '#f59e0b';
      case 'high': return '#ef4444';
      case 'critical': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const getRiskLevelText = (level: string): string => {
    switch (level) {
      case 'low': return 'Low Risk';
      case 'medium': return 'Medium Risk';
      case 'high': return 'High Risk';
      case 'critical': return 'Critical Action';
      default: return 'Unknown Risk';
    }
  };

  const validateCredentials = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (authMethod === 'pin' && action.requiresPin) {
      if (!pin || pin.length < 4) {
        newErrors.pin = 'Please enter a valid 4-digit PIN';
      }
    }

    if (authMethod === 'password' && action.requiresPassword) {
      if (!password || password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      
      if (action.type === 'password_change' && password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBiometricAuth = async () => {
    setBiometricStatus('scanning');
    
    // Simulate biometric authentication
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        const success = Math.random() > 0.2; // 80% success rate for demo
        setBiometricStatus(success ? 'success' : 'failed');
        
        if (success && 'vibrate' in navigator) {
          navigator.vibrate(200);
        }
        
        resolve(success);
      }, 2000);
    });
  };

  const handleSubmit = async () => {
    if (isLockedOut || isLoading) return;

    // Handle biometric authentication
    if (authMethod === 'biometric' && action.requiresBiometric) {
      const biometricSuccess = await handleBiometricAuth();
      
      if (biometricSuccess) {
        const credentials: SecurityCredentials = {
          biometricResult: true,
          timestamp: Date.now()
        };
        onConfirm(credentials);
        return;
      } else {
        setAttempts(prev => prev + 1);
        return;
      }
    }

    // Validate other credentials
    if (!validateCredentials()) {
      setAttempts(prev => prev + 1);
      return;
    }

    // Simulate authentication check
    const authSuccess = Math.random() > 0.1; // 90% success rate for demo
    
    if (authSuccess) {
      const credentials: SecurityCredentials = {
        pin: authMethod === 'pin' ? pin : undefined,
        password: authMethod === 'password' ? password : undefined,
        timestamp: Date.now()
      };
      onConfirm(credentials);
    } else {
      setAttempts(prev => prev + 1);
      setErrors({ general: 'Invalid credentials. Please try again.' });
    }
  };

  const resetForm = () => {
    setPin('');
    setPassword('');
    setConfirmPassword('');
    setErrors({});
    setBiometricStatus('idle');
  };

  // Handle lockout
  useEffect(() => {
    if (attempts >= maxAttempts) {
      setIsLockedOut(true);
      setLockoutTimeRemaining(lockoutDuration * 60); // Convert to seconds
      
      const interval = setInterval(() => {
        setLockoutTimeRemaining(prev => {
          if (prev <= 1) {
            setIsLockedOut(false);
            setAttempts(0);
            resetForm();
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [attempts, maxAttempts, lockoutDuration]);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      resetForm();
      setAttempts(0);
      setIsLockedOut(false);
      
      // Set default auth method based on action requirements
      if (action.requiresBiometric && allowBiometricFallback) {
        setAuthMethod('biometric');
      } else if (action.requiresPin) {
        setAuthMethod('pin');
      } else if (action.requiresPassword) {
        setAuthMethod('password');
      }
    }
  }, [isOpen, action, allowBiometricFallback]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className={`security-modal-overlay ${className}`} onClick={onClose}>
      <div className="security-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="action-info">
            <span className="action-icon">{action.icon}</span>
            <div className="action-details">
              <h2 className="modal-title">{action.title}</h2>
              <div 
                className="risk-level"
                style={{ color: getRiskLevelColor(action.riskLevel) }}
              >
                {getRiskLevelText(action.riskLevel)}
              </div>
            </div>
          </div>
          <button 
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close security modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-content">
          <div className="action-description">
            <p>{action.description}</p>
            {action.confirmationMessage && (
              <div className="confirmation-message">
                <span className="warning-icon">⚠️</span>
                {action.confirmationMessage}
              </div>
            )}
          </div>

          {isLockedOut ? (
            <div className="lockout-section">
              <div className="lockout-icon">🔒</div>
              <h3 className="lockout-title">Account Temporarily Locked</h3>
              <p className="lockout-message">
                Too many failed attempts. Please wait {formatTime(lockoutTimeRemaining)} before trying again.
              </p>
            </div>
          ) : (
            <>
              {/* Auth Method Selection */}
              <div className="auth-method-selection">
                {action.requiresPin && (
                  <button
                    className={`auth-method-btn ${authMethod === 'pin' ? 'active' : ''}`}
                    onClick={() => setAuthMethod('pin')}
                  >
                    <span className="method-icon">🔢</span>
                    <span className="method-label">PIN</span>
                  </button>
                )}
                
                {action.requiresPassword && (
                  <button
                    className={`auth-method-btn ${authMethod === 'password' ? 'active' : ''}`}
                    onClick={() => setAuthMethod('password')}
                  >
                    <span className="method-icon">🔐</span>
                    <span className="method-label">Password</span>
                  </button>
                )}
                
                {action.requiresBiometric && allowBiometricFallback && (
                  <button
                    className={`auth-method-btn ${authMethod === 'biometric' ? 'active' : ''}`}
                    onClick={() => setAuthMethod('biometric')}
                  >
                    <span className="method-icon">👆</span>
                    <span className="method-label">Biometric</span>
                  </button>
                )}
              </div>

              {/* Authentication Input */}
              <div className="auth-input-section">
                {authMethod === 'pin' && (
                  <div className="pin-input-container">
                    <label className="input-label">Enter your PIN</label>
                    <input
                      type="password"
                      value={pin}
                      onChange={(e) => {
                        setPin(e.target.value);
                        if (errors.pin) {
                          setErrors(prev => ({ ...prev, pin: '' }));
                        }
                      }}
                      maxLength={6}
                      placeholder="••••••"
                      className={`pin-input ${errors.pin ? 'error' : ''}`}
                      disabled={isLoading}
                    />
                    {errors.pin && <div className="error-message">{errors.pin}</div>}
                  </div>
                )}

                {authMethod === 'password' && (
                  <div className="password-input-container">
                    <label className="input-label">
                      {action.type === 'password_change' ? 'New Password' : 'Enter your password'}
                    </label>
                    <div className="password-field">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password) {
                            setErrors(prev => ({ ...prev, password: '' }));
                          }
                        }}
                        placeholder="Enter password"
                        className={`password-input ${errors.password ? 'error' : ''}`}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                    {errors.password && <div className="error-message">{errors.password}</div>}
                    
                    {action.type === 'password_change' && (
                      <>
                        <label className="input-label">Confirm New Password</label>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            if (errors.confirmPassword) {
                              setErrors(prev => ({ ...prev, confirmPassword: '' }));
                            }
                          }}
                          placeholder="Confirm password"
                          className={`password-input ${errors.confirmPassword ? 'error' : ''}`}
                          disabled={isLoading}
                        />
                        {errors.confirmPassword && <div className="error-message">{errors.confirmPassword}</div>}
                      </>
                    )}
                  </div>
                )}

                {authMethod === 'biometric' && (
                  <div className="biometric-section">
                    <div className={`biometric-indicator ${biometricStatus}`}>
                      {biometricStatus === 'idle' && <span className="biometric-icon">👆</span>}
                      {biometricStatus === 'scanning' && <span className="biometric-icon scanning">🔍</span>}
                      {biometricStatus === 'success' && <span className="biometric-icon">✅</span>}
                      {biometricStatus === 'failed' && <span className="biometric-icon">❌</span>}
                    </div>
                    <div className="biometric-text">
                      {biometricStatus === 'idle' && 'Touch sensor to authenticate'}
                      {biometricStatus === 'scanning' && 'Scanning...'}
                      {biometricStatus === 'success' && 'Authentication successful'}
                      {biometricStatus === 'failed' && 'Authentication failed. Try again'}
                    </div>
                  </div>
                )}
              </div>

              {errors.general && (
                <div className="general-error">
                  <span className="error-icon">❌</span>
                  {errors.general}
                </div>
              )}

              {attempts > 0 && attempts < maxAttempts && (
                <div className="attempts-warning">
                  <span className="warning-icon">⚠️</span>
                  {maxAttempts - attempts} attempt{maxAttempts - attempts !== 1 ? 's' : ''} remaining
                </div>
              )}
            </>
          )}
        </div>

        <div className="modal-actions">
          <button
            className="cancel-btn"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
          
          {!isLockedOut && (
            <button
              className="confirm-btn"
              onClick={handleSubmit}
              disabled={isLoading || 
                (authMethod === 'pin' && (!pin || pin.length < 4)) ||
                (authMethod === 'password' && (!password || password.length < 6))
              }
            >
              {isLoading ? (
                <span className="loading-content">
                  <span className="spinner"></span>
                  Verifying...
                </span>
              ) : (
                `Confirm ${action.type.replace('_', ' ')}`
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SecurityModal;
