import React, { useState, useEffect, useRef } from 'react';

interface SecurityPinFormProps {
  mode: 'setup' | 'verify' | 'change';
  onSubmit: (pin: string, confirmPin?: string) => void;
  onCancel?: () => void;
  loading?: boolean;
  error?: string;
  maxAttempts?: number;
  currentAttempts?: number;
  pinLength?: number;
  allowBiometric?: boolean;
  onBiometricAuth?: () => void;
  className?: string;
}

const SecurityPinForm: React.FC<SecurityPinFormProps> = ({
  mode,
  onSubmit,
  onCancel,
  loading = false,
  error,
  maxAttempts = 5,
  currentAttempts = 0,
  pinLength = 6,
  allowBiometric = false,
  onBiometricAuth,
  className = ''
}) => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showConfirmStep, setShowConfirmStep] = useState(false);
  const [maskPin, setMaskPin] = useState(true);
  const [shakeAnimation, setShakeAnimation] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  useEffect(() => {
    if (error) {
      setShakeAnimation(true);
      setPin('');
      setConfirmPin('');
      setShowConfirmStep(false);
      
      // Reset animation after it completes
      setTimeout(() => setShakeAnimation(false), 500);
      
      // Focus first input after error
      if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    }
  }, [error]);

  const getTitle = () => {
    switch (mode) {
      case 'setup':
        return showConfirmStep ? 'Confirm Your PIN' : 'Set Up Security PIN';
      case 'verify':
        return 'Enter Your PIN';
      case 'change':
        return showConfirmStep ? 'Confirm New PIN' : 'Enter New PIN';
      default:
        return 'Security PIN';
    }
  };

  const getSubtitle = () => {
    switch (mode) {
      case 'setup':
        return showConfirmStep 
          ? 'Enter your PIN again to confirm' 
          : `Create a ${pinLength}-digit PIN to secure your account`;
      case 'verify':
        return 'Enter your PIN to continue';
      case 'change':
        return showConfirmStep 
          ? 'Enter your new PIN again to confirm' 
          : `Enter a new ${pinLength}-digit PIN`;
      default:
        return '';
    }
  };

  const handlePinChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return; // Only allow single digits

    const currentPin = showConfirmStep ? confirmPin : pin;
    const newPin = currentPin.split('');
    newPin[index] = value;
    const updatedPin = newPin.join('').slice(0, pinLength);

    if (showConfirmStep) {
      setConfirmPin(updatedPin);
    } else {
      setPin(updatedPin);
    }

    // Auto-focus next input
    if (value && index < pinLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when PIN is complete
    if (updatedPin.length === pinLength) {
      if (mode === 'verify') {
        onSubmit(updatedPin);
      } else if (mode === 'setup' || mode === 'change') {
        if (!showConfirmStep) {
          setShowConfirmStep(true);
          // Focus first input of confirm step
          setTimeout(() => {
            if (inputRefs.current[0]) {
              inputRefs.current[0].focus();
            }
          }, 100);
        } else {
          // Both PINs entered, submit
          onSubmit(pin, updatedPin);
        }
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace') {
      const currentPin = showConfirmStep ? confirmPin : pin;
      
      if (currentPin[index]) {
        // Clear current digit
        handlePinChange(index, '');
      } else if (index > 0) {
        // Move to previous input and clear it
        inputRefs.current[index - 1]?.focus();
        handlePinChange(index - 1, '');
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < pinLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, pinLength);
    
    if (showConfirmStep) {
      setConfirmPin(pastedData);
    } else {
      setPin(pastedData);
    }

    // Focus appropriate input
    const nextIndex = Math.min(pastedData.length, pinLength - 1);
    if (inputRefs.current[nextIndex]) {
      inputRefs.current[nextIndex].focus();
    }
  };

  const handleBack = () => {
    if (showConfirmStep) {
      setShowConfirmStep(false);
      setConfirmPin('');
      // Focus first input of previous step
      setTimeout(() => {
        if (inputRefs.current[0]) {
          inputRefs.current[0].focus();
        }
      }, 100);
    } else if (onCancel) {
      onCancel();
    }
  };

  const currentPin = showConfirmStep ? confirmPin : pin;
  const remainingAttempts = maxAttempts - currentAttempts;

  return (
    <div className={`security-pin-form ${className}`}>
      <div className="pin-form-header">
        <h2 className="pin-form-title">{getTitle()}</h2>
        <p className="pin-form-subtitle">{getSubtitle()}</p>
      </div>

      {error && (
        <div className="pin-form-error">
          <span className="error-icon">⚠️</span>
          <span className="error-message">{error}</span>
          {mode === 'verify' && remainingAttempts > 0 && (
            <p className="attempts-remaining">
              {remainingAttempts} attempt{remainingAttempts !== 1 ? 's' : ''} remaining
            </p>
          )}
        </div>
      )}

      <div className={`pin-input-container ${shakeAnimation ? 'shake' : ''}`}>
        <div className="pin-input-grid">
          {Array.from({ length: pinLength }).map((_, index) => (
            <input
              key={`${showConfirmStep ? 'confirm' : 'pin'}-${index}`}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type={maskPin ? 'password' : 'text'}
              inputMode="numeric"
              pattern="\d*"
              maxLength={1}
              className={`pin-input ${currentPin[index] ? 'pin-input-filled' : ''}`}
              value={currentPin[index] || ''}
              onChange={(e) => handlePinChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              disabled={loading}
              autoComplete="off"
            />
          ))}
        </div>

        <button
          type="button"
          className="pin-visibility-toggle"
          onClick={() => setMaskPin(!maskPin)}
          disabled={loading}
        >
          {maskPin ? '👁️ Show PIN' : '🙈 Hide PIN'}
        </button>
      </div>

      {mode === 'setup' && showConfirmStep && pin !== confirmPin && confirmPin.length === pinLength && (
        <div className="pin-mismatch-error">
          <span className="error-icon">⚠️</span>
          <span className="error-message">PINs don't match. Please try again.</span>
        </div>
      )}

      <div className="pin-form-actions">
        <button
          type="button"
          className="back-button"
          onClick={handleBack}
          disabled={loading}
        >
          {showConfirmStep ? '← Back' : 'Cancel'}
        </button>

        {allowBiometric && onBiometricAuth && mode === 'verify' && (
          <button
            type="button"
            className="biometric-button"
            onClick={onBiometricAuth}
            disabled={loading}
          >
            <span className="biometric-icon">👆</span>
            Use Biometric
          </button>
        )}
      </div>

      {mode === 'verify' && (
        <div className="pin-form-footer">
          <p className="forgot-pin-text">
            Forgot your PIN?{' '}
            <button
              type="button"
              className="forgot-pin-link"
              disabled={loading}
            >
              Reset PIN
            </button>
          </p>
        </div>
      )}

      {loading && (
        <div className="pin-loading-overlay">
          <div className="loading-spinner" />
          <span className="loading-text">Verifying...</span>
        </div>
      )}
    </div>
  );
};

export default SecurityPinForm;
