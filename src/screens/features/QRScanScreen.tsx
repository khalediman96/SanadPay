/* src/screens/features/QRScanScreen.tsx */
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Camera, 
  Flashlight, 
  RotateCcw, 
  Image, 
  AlertCircle, 
  Clock,
  X,
  Copy,
  ExternalLink,
  Trash2,
  QrCode,
  Plus,
  DollarSign,
  Link,
  Type
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface RecentQRCode {
  id: string;
  content: string;
  type: 'payment' | 'url' | 'text';
  timestamp: Date;
  scannedFrom: 'camera' | 'gallery';
}

export const QRScanScreen: React.FC = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>('environment');
  const [showRecentQR, setShowRecentQR] = useState(false);
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const [generatorType, setGeneratorType] = useState<'payment' | 'url' | 'text'>('payment');
  const [generatorData, setGeneratorData] = useState({
    amount: '',
    note: '',
    url: '',
    text: ''
  });
  const [recentQRCodes, setRecentQRCodes] = useState<RecentQRCode[]>([
    {
      id: '1',
      content: 'walletplus://pay/john.doe?amount=25.00',
      type: 'payment',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      scannedFrom: 'camera'
    },
    {
      id: '2',
      content: 'https://walletplus.app/promo/newuser',
      type: 'url',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      scannedFrom: 'gallery'
    },
    {
      id: '3',
      content: 'WIFI:T:WPA;S:MyNetwork;P:password123;;',
      type: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      scannedFrom: 'camera'
    }
  ]);

  useEffect(() => {
    requestCameraPermission();
    return () => {
      // Cleanup: stop camera when component unmounts
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const requestCameraPermission = async (facingMode: 'environment' | 'user' = 'environment') => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: facingMode, // Use specified camera
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      setHasPermission(true);
      setStream(mediaStream);
      setCameraFacing(facingMode);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error('Camera access denied:', err);
      setHasPermission(false);
      setError('Camera access is required to scan QR codes. Please enable camera permissions in your browser settings.');
    }
  };

  const toggleFlashlight = async () => {
    if (stream) {
      const track = stream.getVideoTracks()[0];
      const capabilities = track.getCapabilities() as MediaTrackCapabilities & { torch?: boolean };
      
      if (capabilities.torch) {
        try {
          await track.applyConstraints({
            advanced: [{ torch: !flashlightOn } as MediaTrackConstraintSet]
          });
          setFlashlightOn(!flashlightOn);
        } catch (err) {
          console.error('Flashlight toggle failed:', err);
        }
      }
    }
  };

  const switchCamera = async () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    
    const newFacing = cameraFacing === 'environment' ? 'user' : 'environment';
    await requestCameraPermission(newFacing);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real app, you would process the image to extract QR code
      console.log('Processing uploaded image:', file.name);
      
      // Show loading state
      setIsScanning(true);
      
      // Simulate QR code detection from image
      setTimeout(() => {
        setIsScanning(false);
        // Simulate different QR codes based on file name for demo
        const mockQRCodes = [
          'walletplus://pay/user123?amount=25.00&note=Dinner',
          'https://walletplus.app/download',
          'WIFI:T:WPA;S:HomeNetwork;P:password123;;',
          'walletplus://receive/merchant456?amount=15.50'
        ];
        const randomQR = mockQRCodes[Math.floor(Math.random() * mockQRCodes.length)];
        handleQRCodeDetected(randomQR, 'gallery');
      }, 1500);
    }
    
    // Reset file input
    event.target.value = '';
  };

  const handleQRCodeDetected = (qrData: string, source: 'camera' | 'gallery' = 'camera') => {
    console.log('QR Code detected:', qrData);
    
    // Determine QR code type
    let type: 'payment' | 'url' | 'text' = 'text';
    if (qrData.startsWith('walletplus://pay/') || qrData.startsWith('walletplus://receive/')) {
      type = 'payment';
    } else if (qrData.startsWith('http') || qrData.startsWith('https')) {
      type = 'url';
    }
    
    // Add to recent QR codes
    const newQRCode: RecentQRCode = {
      id: Date.now().toString(),
      content: qrData,
      type,
      timestamp: new Date(),
      scannedFrom: source
    };
    
    setRecentQRCodes(prev => [newQRCode, ...prev.slice(0, 9)]); // Keep last 10
    
    // Parse QR code data
    try {
      if (qrData.startsWith('walletplus://pay/')) {
        // Extract payment information
        const url = new URL(qrData);
        const userId = url.pathname.split('/').pop();
        const amount = url.searchParams.get('amount');
        const note = url.searchParams.get('note');
        
        // Navigate to send money with pre-filled data
        navigate('/send', { 
          state: { 
            recipient: { id: userId },
            amount: amount || '',
            note: note || ''
          }
        });
      } else if (qrData.startsWith('walletplus://receive/')) {
        // Extract receive information
        const url = new URL(qrData);
        const userId = url.pathname.split('/').pop();
        const amount = url.searchParams.get('amount');
        
        // Navigate to receive money
        navigate('/receive', { 
          state: { 
            sender: { id: userId },
            amount: amount || ''
          }
        });
      } else if (qrData.startsWith('http')) {
        // Handle web URLs
        const shouldOpen = confirm(`Open this link?\n${qrData}`);
        if (shouldOpen) {
          window.open(qrData, '_blank');
        }
      } else {
        // Show raw QR data with copy option
        const shouldCopy = confirm(`QR Code Content:\n${qrData}\n\nCopy to clipboard?`);
        if (shouldCopy) {
          navigator.clipboard.writeText(qrData);
        }
      }
    } catch (err) {
      console.error('Error parsing QR code:', err);
      const shouldCopy = confirm(`QR Code Content:\n${qrData}\n\nCopy to clipboard?`);
      if (shouldCopy) {
        navigator.clipboard.writeText(qrData);
      }
    }
  };

  // Simulate QR code detection (in real app, use a QR scanning library)
  const simulateQRDetection = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      handleQRCodeDetected('walletplus://pay/john.doe?amount=50.00&note=Lunch');
    }, 2000);
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };

  const getQRTypeIcon = (type: 'payment' | 'url' | 'text') => {
    switch (type) {
      case 'payment': return '💳';
      case 'url': return '🔗';
      case 'text': return '📄';
    }
  };

  const handleRecentQRClick = (qrCode: RecentQRCode) => {
    setShowRecentQR(false);
    handleQRCodeDetected(qrCode.content, qrCode.scannedFrom);
  };

  const copyQRContent = (content: string) => {
    navigator.clipboard.writeText(content);
    alert('QR code content copied to clipboard!');
  };

  const deleteRecentQR = (id: string) => {
    setRecentQRCodes(prev => prev.filter(qr => qr.id !== id));
  };

  const generateQRCode = () => {
    let qrContent = '';
    
    switch (generatorType) {
      case 'payment':
        if (generatorData.amount) {
          qrContent = `walletplus://pay/current-user?amount=${generatorData.amount}`;
          if (generatorData.note) {
            qrContent += `&note=${encodeURIComponent(generatorData.note)}`;
          }
        } else {
          qrContent = 'walletplus://pay/current-user';
        }
        break;
      case 'url':
        qrContent = generatorData.url || '';
        break;
      case 'text':
        qrContent = generatorData.text || '';
        break;
    }

    if (qrContent) {
      // In a real app, you would generate the actual QR code image
      console.log('Generated QR Code:', qrContent);
      
      // Add to recent QR codes
      const newQRCode: RecentQRCode = {
        id: Date.now().toString(),
        content: qrContent,
        type: generatorType,
        timestamp: new Date(),
        scannedFrom: 'camera' // Mark as generated
      };
      
      setRecentQRCodes(prev => [newQRCode, ...prev.slice(0, 9)]);
      
      // Show success and close modal
      alert(`QR Code generated successfully!\n\nContent: ${qrContent}`);
      setShowQRGenerator(false);
      
      // Reset form
      setGeneratorData({
        amount: '',
        note: '',
        url: '',
        text: ''
      });
    } else {
      alert('Please fill in the required fields');
    }
  };

  const resetGeneratorForm = () => {
    setGeneratorData({
      amount: '',
      note: '',
      url: '',
      text: ''
    });
  };

  const renderRecentQRModal = () => {
    if (!showRecentQR) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent QR Codes</h2>
            <button
              onClick={() => setShowRecentQR(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="overflow-y-auto max-h-96">
            {recentQRCodes.length === 0 ? (
              <div className="p-6 text-center">
                <Camera size={48} className="mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 dark:text-gray-400">No recent QR codes</p>
              </div>
            ) : (
              <div className="p-4 space-y-3">
                {recentQRCodes.map((qrCode) => (
                  <div
                    key={qrCode.id}
                    className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 cursor-pointer" onClick={() => handleRecentQRClick(qrCode)}>
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-lg">{getQRTypeIcon(qrCode.type)}</span>
                          <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                            {qrCode.type} • {qrCode.scannedFrom}
                          </span>
                        </div>
                        <p className="text-sm text-gray-900 dark:text-white font-medium mb-1 truncate">
                          {qrCode.content.length > 50 
                            ? `${qrCode.content.substring(0, 50)}...` 
                            : qrCode.content
                          }
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {formatTimestamp(qrCode.timestamp)}
                        </p>
                      </div>
                      
                      <div className="flex space-x-1 ml-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            copyQRContent(qrCode.content);
                          }}
                          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                        >
                          <Copy size={14} className="text-gray-600 dark:text-gray-400" />
                        </button>
                        
                        {qrCode.type === 'url' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(qrCode.content, '_blank');
                            }}
                            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                          >
                            <ExternalLink size={14} className="text-gray-600 dark:text-gray-400" />
                          </button>
                        )}
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteRecentQR(qrCode.id);
                          }}
                          className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={14} className="text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Modal Footer */}
          {recentQRCodes.length > 0 && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <Button
                onClick={() => setRecentQRCodes([])}
                variant="outline"
                className="w-full"
              >
                Clear All
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderQRGeneratorModal = () => {
    if (!showQRGenerator) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Generate QR Code</h2>
            <button
              onClick={() => setShowQRGenerator(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-6">
            {/* QR Type Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-3">
                QR Code Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setGeneratorType('payment')}
                  className={`p-3 rounded-xl border-2 transition-colors ${
                    generatorType === 'payment'
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  <DollarSign size={20} className={`mx-auto mb-1 ${
                    generatorType === 'payment' ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'
                  }`} />
                  <p className={`text-xs ${
                    generatorType === 'payment' ? 'text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    Payment
                  </p>
                </button>
                
                <button
                  onClick={() => setGeneratorType('url')}
                  className={`p-3 rounded-xl border-2 transition-colors ${
                    generatorType === 'url'
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  <Link size={20} className={`mx-auto mb-1 ${
                    generatorType === 'url' ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'
                  }`} />
                  <p className={`text-xs ${
                    generatorType === 'url' ? 'text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    URL
                  </p>
                </button>
                
                <button
                  onClick={() => setGeneratorType('text')}
                  className={`p-3 rounded-xl border-2 transition-colors ${
                    generatorType === 'text'
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  <Type size={20} className={`mx-auto mb-1 ${
                    generatorType === 'text' ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'
                  }`} />
                  <p className={`text-xs ${
                    generatorType === 'text' ? 'text-blue-700 dark:text-blue-300' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    Text
                  </p>
                </button>
              </div>
            </div>

            {/* Form Fields */}
            {generatorType === 'payment' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Amount (Optional)
                  </label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={generatorData.amount}
                    onChange={(e) => setGeneratorData(prev => ({...prev, amount: e.target.value}))}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Note (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="What's this for?"
                    value={generatorData.note}
                    onChange={(e) => setGeneratorData(prev => ({...prev, note: e.target.value}))}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            )}

            {generatorType === 'url' && (
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Website URL *
                </label>
                <input
                  type="url"
                  placeholder="https://example.com"
                  value={generatorData.url}
                  onChange={(e) => setGeneratorData(prev => ({...prev, url: e.target.value}))}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                  required
                />
              </div>
            )}

            {generatorType === 'text' && (
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Text Content *
                </label>
                <textarea
                  placeholder="Enter any text to encode..."
                  value={generatorData.text}
                  onChange={(e) => setGeneratorData(prev => ({...prev, text: e.target.value}))}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white resize-none"
                  required
                />
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => {
                resetGeneratorForm();
                setShowQRGenerator(false);
              }}
              className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={generateQRCode}
              className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <QrCode size={16} />
              Generate
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCameraView = () => {
    if (hasPermission === null) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-center text-white">
            <Camera size={48} className="mx-auto mb-4 opacity-50" />
            <p>Requesting camera access...</p>
          </div>
        </div>
      );
    }

    if (hasPermission === false) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 p-6">
          <div className="text-center text-white max-w-sm">
            <AlertCircle size={48} className="mx-auto mb-4 text-red-500" />
            <h3 className="text-lg font-semibold mb-2">Camera Access Required</h3>
            <p className="text-sm text-gray-300 mb-4">{error}</p>
            <Button onClick={() => requestCameraPermission()} variant="outline">
              Try Again
            </Button>
          </div>
        </div>
      );
    }

    return (
      <>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />
        
        {/* QR Code scanning overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className={`w-64 h-64 border-2 border-white rounded-2xl relative ${isScanning ? 'animate-pulse' : ''}`}>
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-lg" />
              
              {/* Scanning line animation */}
              {isScanning && (
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 animate-bounce" />
              )}
            </div>
            
            <p className="text-center text-white mt-4 text-sm">
              {isScanning ? 'Scanning...' : 'Align QR code within the frame'}
            </p>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-black relative">
      <Header
        title="Scan QR Code"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      {/* Camera View */}
      <div className="relative h-screen bg-gray-900 overflow-hidden">
        {renderCameraView()}

        {/* Camera Controls */}
        {hasPermission && (
          <div className="absolute bottom-20 left-0 right-0 px-6">
            <div className="flex items-center justify-center space-x-6">
              {/* Image Upload */}
              <div className="flex flex-col items-center">
                <label className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-30 transition-colors">
                  <Image size={24} className="text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                <span className="text-white text-xs mt-1">Gallery</span>
              </div>

              {/* Scan Button */}
              <div className="flex flex-col items-center">
                <button
                  onClick={simulateQRDetection}
                  disabled={isScanning}
                  className={`w-16 h-16 bg-white rounded-full flex items-center justify-center ${
                    isScanning ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
                  } transition-colors`}
                >
                  {isScanning ? (
                    <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Camera size={28} className="text-gray-800" />
                  )}
                </button>
                <span className="text-white text-xs mt-1">
                  {isScanning ? 'Scanning...' : 'Capture'}
                </span>
              </div>

              {/* Flashlight Toggle */}
              <div className="flex flex-col items-center">
                <button
                  onClick={toggleFlashlight}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    flashlightOn 
                      ? 'bg-yellow-500 hover:bg-yellow-600' 
                      : 'bg-white bg-opacity-20 hover:bg-opacity-30'
                  }`}
                >
                  <Flashlight size={24} className="text-white" />
                </button>
                <span className="text-white text-xs mt-1">
                  {flashlightOn ? 'Flash On' : 'Flash'}
                </span>
              </div>

              {/* Switch Camera */}
              <div className="flex flex-col items-center">
                <button
                  onClick={switchCamera}
                  className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors"
                >
                  <RotateCcw size={24} className="text-white" />
                </button>
                <span className="text-white text-xs mt-1">
                  {cameraFacing === 'environment' ? 'Front' : 'Back'}
                </span>
              </div>

              {/* QR Generator */}
              <div className="flex flex-col items-center">
                <button
                  onClick={() => setShowQRGenerator(true)}
                  className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  <Plus size={24} className="text-white" />
                </button>
                <span className="text-white text-xs mt-1">Generate</span>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="absolute top-20 left-0 right-0 px-6">
          <div className="bg-black bg-opacity-50 rounded-xl p-4 text-center">
            <p className="text-white text-sm">
              {isScanning 
                ? 'Processing QR code...' 
                : 'Point your camera at a QR code to scan it'
              }
            </p>
            {!isScanning && (
              <p className="text-white/70 text-xs mt-1">
                Tap capture to scan, or upload from gallery
              </p>
            )}
          </div>
        </div>

        {/* Recent QR Codes */}
        <div className="absolute top-32 right-4">
          <button
            onClick={() => setShowRecentQR(true)}
            className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors relative"
          >
            <Clock size={16} className="text-white" />
            {recentQRCodes.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                {recentQRCodes.length > 9 ? '9+' : recentQRCodes.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Recent QR Codes Modal */}
      {renderRecentQRModal()}

      {/* QR Generator Modal */}
      {renderQRGeneratorModal()}
    </div>
  );
};
