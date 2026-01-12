import React, { useState, useEffect } from 'react';

interface BiometricSetupProps {
  onComplete: (enabled: boolean) => void;
  onSkip?: () => void;
  availableMethods: BiometricMethod[];
  loading?: boolean;
  error?: string;
  className?: string;
}

interface BiometricMethod {
  type: 'fingerprint' | 'face' | 'voice' | 'iris';
  name: string;
  icon: string;
  supported: boolean;
  enrolled: boolean;
}

const BiometricSetup: React.FC<BiometricSetupProps> = ({
  onComplete,
  onSkip,
  availableMethods,
  loading = false,
  error,
  className = ''
}) => {
  const [currentStep, setCurrentStep] = useState<'intro' | 'select' | 'setup' | 'test' | 'complete'>('intro');
  const [selectedMethods, setSelectedMethods] = useState<string[]>([]);
  const [setupProgress, setSetupProgress] = useState<{ [key: string]: 'pending' | 'in-progress' | 'success' | 'failed' }>({});
  const [testResults, setTestResults] = useState<{ [key: string]: boolean }>({});

  const supportedMethods = availableMethods.filter(method => method.supported);
  const enrolledMethods = supportedMethods.filter(method => method.enrolled);

  useEffect(() => {
    // Auto-select already enrolled methods
    const enrolled = enrolledMethods.map(method => method.type);
    setSelectedMethods(enrolled);
  }, [enrolledMethods]);

  const handleMethodToggle = (methodType: string) => {
    setSelectedMethods(prev => 
      prev.includes(methodType)
        ? prev.filter(type => type !== methodType)
        : [...prev, methodType]
    );
  };

  const handleStartSetup = () => {
    if (selectedMethods.length === 0) return;
    
    setCurrentStep('setup');
    const progress: { [key: string]: 'pending' | 'in-progress' | 'success' | 'failed' } = {};
    selectedMethods.forEach(method => {
      const isEnrolled = enrolledMethods.some(enrolled => enrolled.type === method);
      progress[method] = isEnrolled ? 'success' : 'pending';
    });
    setSetupProgress(progress);
  };

  const simulateBiometricSetup = async (methodType: string): Promise<boolean> => {
    setSetupProgress(prev => ({ ...prev, [methodType]: 'in-progress' }));
    
    // Simulate setup process
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000));
    
    // Simulate success/failure (90% success rate)
    const success = Math.random() > 0.1;
    
    setSetupProgress(prev => ({ ...prev, [methodType]: success ? 'success' : 'failed' }));
    return success;
  };

  const simulateBiometricTest = async (methodType: string): Promise<boolean> => {
    // Simulate biometric test
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate success/failure (95% success rate for testing)
    const success = Math.random() > 0.05;
    setTestResults(prev => ({ ...prev, [methodType]: success }));
    return success;
  };

  const handleSetupMethod = async (methodType: string) => {
    const method = supportedMethods.find(m => m.type === methodType);
    if (!method) return;

    if (method.enrolled) {
      // Already enrolled, mark as success
      setSetupProgress(prev => ({ ...prev, [methodType]: 'success' }));
    } else {
      // Perform setup
      await simulateBiometricSetup(methodType);
    }
  };

  const handleTestMethod = async (methodType: string) => {
    await simulateBiometricTest(methodType);
  };

  const handleSetupComplete = () => {
    const successfulMethods = Object.entries(setupProgress)
      .filter(([, status]) => status === 'success')
      .map(([method]) => method);
    
    if (successfulMethods.length > 0) {
      setCurrentStep('test');
    } else {
      // No successful setups, complete with disabled biometrics
      onComplete(false);
    }
  };

  const handleTestComplete = () => {
    const hasSuccessfulTests = Object.values(testResults).some(result => result);
    setCurrentStep('complete');
    
    setTimeout(() => {
      onComplete(hasSuccessfulTests);
    }, 2000);
  };

  const getMethodIcon = (method: BiometricMethod) => {
    if (method.enrolled) return '✅';
    
    const status = setupProgress[method.type];
    switch (status) {
      case 'in-progress': return '⏳';
      case 'success': return '✅';
      case 'failed': return '❌';
      default: return method.icon;
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 'intro':
        return (
          <div className="biometric-intro">
            <div className="intro-icon">🔒</div>
            <h2 className="intro-title">Secure Your Account</h2>
            <p className="intro-description">
              Use biometric authentication for quick and secure access to your wallet.
              Your biometric data is stored securely on your device and never shared.
            </p>
            <div className="intro-benefits">
              <div className="benefit-item">
                <span className="benefit-icon">⚡</span>
                <span className="benefit-text">Quick Access</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🛡️</span>
                <span className="benefit-text">Enhanced Security</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🔐</span>
                <span className="benefit-text">Private & Secure</span>
              </div>
            </div>
            <div className="intro-actions">
              <button
                className="primary-button"
                onClick={() => setCurrentStep('select')}
                disabled={loading || supportedMethods.length === 0}
              >
                Set Up Biometrics
              </button>
              {onSkip && (
                <button
                  className="secondary-button"
                  onClick={onSkip}
                  disabled={loading}
                >
                  Skip for Now
                </button>
              )}
            </div>
          </div>
        );

      case 'select':
        return (
          <div className="biometric-select">
            <h2 className="select-title">Choose Authentication Methods</h2>
            <p className="select-description">
              Select the biometric methods you'd like to use:
            </p>
            <div className="methods-list">
              {supportedMethods.map(method => (
                <div
                  key={method.type}
                  className={`method-item ${selectedMethods.includes(method.type) ? 'selected' : ''} ${method.enrolled ? 'enrolled' : ''}`}
                  onClick={() => !method.enrolled && handleMethodToggle(method.type)}
                >
                  <span className="method-icon">{method.icon}</span>
                  <div className="method-info">
                    <span className="method-name">{method.name}</span>
                    {method.enrolled && (
                      <span className="enrolled-badge">Already Set Up</span>
                    )}
                  </div>
                  {selectedMethods.includes(method.type) && (
                    <span className="selected-indicator">✓</span>
                  )}
                </div>
              ))}
            </div>
            <div className="select-actions">
              <button
                className="primary-button"
                onClick={handleStartSetup}
                disabled={loading || selectedMethods.length === 0}
              >
                Continue
              </button>
              <button
                className="secondary-button"
                onClick={() => setCurrentStep('intro')}
                disabled={loading}
              >
                Back
              </button>
            </div>
          </div>
        );

      case 'setup': {
        const pendingSetups = Object.entries(setupProgress).filter(([, status]) => status === 'pending');
        const currentSetup = pendingSetups[0];
        
        return (
          <div className="biometric-setup">
            <h2 className="setup-title">Setting Up Biometrics</h2>
            <div className="setup-progress">
              {selectedMethods.map(methodType => {
                const method = supportedMethods.find(m => m.type === methodType);
                const status = setupProgress[methodType];
                
                return (
                  <div key={methodType} className={`setup-item ${status}`}>
                    <span className="setup-icon">{getMethodIcon(method!)}</span>
                    <span className="setup-name">{method!.name}</span>
                    <span className="setup-status">
                      {status === 'pending' && 'Waiting...'}
                      {status === 'in-progress' && 'Setting up...'}
                      {status === 'success' && 'Complete'}
                      {status === 'failed' && 'Failed'}
                    </span>
                  </div>
                );
              })}
            </div>
            
            {currentSetup && (
              <div className="current-setup">
                <div className="setup-instructions">
                  <h3>Setting up {supportedMethods.find(m => m.type === currentSetup[0])?.name}</h3>
                  <p>Follow the prompts on your device to complete the setup.</p>
                </div>
                <button
                  className="primary-button"
                  onClick={() => handleSetupMethod(currentSetup[0])}
                  disabled={loading}
                >
                  Start Setup
                </button>
              </div>
            )}

            {pendingSetups.length === 0 && (
              <div className="setup-actions">
                <button
                  className="primary-button"
                  onClick={handleSetupComplete}
                  disabled={loading}
                >
                  Continue
                </button>
              </div>
            )}
          </div>
        );
      }

      case 'test': {
        const successfulMethods = Object.entries(setupProgress)
          .filter(([, status]) => status === 'success')
          .map(([method]) => method);
        
        return (
          <div className="biometric-test">
            <h2 className="test-title">Test Your Biometrics</h2>
            <p className="test-description">
              Let's make sure everything is working correctly:
            </p>
            <div className="test-methods">
              {successfulMethods.map(methodType => {
                const method = supportedMethods.find(m => m.type === methodType);
                const testResult = testResults[methodType];
                
                return (
                  <div key={methodType} className="test-method">
                    <div className="test-method-info">
                      <span className="test-icon">{method!.icon}</span>
                      <span className="test-name">{method!.name}</span>
                      {testResult !== undefined && (
                        <span className={`test-result ${testResult ? 'success' : 'failed'}`}>
                          {testResult ? '✅ Success' : '❌ Failed'}
                        </span>
                      )}
                    </div>
                    {testResult === undefined && (
                      <button
                        className="test-button"
                        onClick={() => handleTestMethod(methodType)}
                        disabled={loading}
                      >
                        Test
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            
            {Object.keys(testResults).length === successfulMethods.length && (
              <div className="test-actions">
                <button
                  className="primary-button"
                  onClick={handleTestComplete}
                  disabled={loading}
                >
                  Complete Setup
                </button>
              </div>
            )}
          </div>
        );
      }

      case 'complete': {
        const hasSuccess = Object.values(testResults).some(result => result);
        
        return (
          <div className="biometric-complete">
            <div className="complete-icon">
              {hasSuccess ? '🎉' : '⚠️'}
            </div>
            <h2 className="complete-title">
              {hasSuccess ? 'Biometric Setup Complete!' : 'Setup Issues Detected'}
            </h2>
            <p className="complete-description">
              {hasSuccess 
                ? 'Your biometric authentication is now active and ready to use.'
                : 'Some biometric methods may not be working properly. You can try setting them up again later in Settings.'
              }
            </p>
            <div className="loading-indicator">
              <div className="loading-spinner" />
              <span className="loading-text">Finalizing setup...</span>
            </div>
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className={`biometric-setup ${className}`}>
      {error && (
        <div className="biometric-error">
          <span className="error-icon">⚠️</span>
          <span className="error-message">{error}</span>
        </div>
      )}

      <div className="biometric-content">
        {getStepContent()}
      </div>

      <div className="biometric-footer">
        <div className="step-indicator">
          <div className={`step ${currentStep === 'intro' || currentStep === 'select' ? 'active' : 'complete'}`} />
          <div className={`step ${currentStep === 'setup' ? 'active' : currentStep === 'test' || currentStep === 'complete' ? 'complete' : ''}`} />
          <div className={`step ${currentStep === 'test' ? 'active' : currentStep === 'complete' ? 'complete' : ''}`} />
          <div className={`step ${currentStep === 'complete' ? 'active' : ''}`} />
        </div>
      </div>
    </div>
  );
};

export default BiometricSetup;
