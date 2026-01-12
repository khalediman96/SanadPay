/* Monthly Bill Payment Screen - src/screens/features/MonthlyBillScreen.tsx */
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Calendar, 
  CreditCard, 
  CheckCircle,
  AlertCircle,
  Clock,
  FileText
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

interface BillInfo {
  accountNumber: string;
  customerName: string;
  currentBill: number;
  dueDate: string;
  status: 'current' | 'overdue' | 'paid';
  billPeriod: string;
}

export const MonthlyBillScreen: React.FC = () => {
  const navigate = useNavigate();
  const { provider } = useParams<{ provider: string }>();
  
  const [accountNumber, setAccountNumber] = useState('');
  const [billInfo, setBillInfo] = useState<BillInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const providerInfo = {
    mtn: { name: 'MTN', color: 'bg-yellow-600', logo: '📱' },
    zain: { name: 'Zain', color: 'bg-purple-600', logo: '📲' },
    orange: { name: 'Orange', color: 'bg-orange-600', logo: '📱' }
  };

  const currentProvider = providerInfo[provider as keyof typeof providerInfo] || providerInfo.mtn;

  const lookupBill = async () => {
    if (!accountNumber) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Mock bill data
      setBillInfo({
        accountNumber,
        customerName: 'John Doe',
        currentBill: 45.00,
        dueDate: '2025-01-15',
        status: 'current',
        billPeriod: 'December 2024'
      });
      setIsLoading(false);
    }, 1500);
  };

  const payBill = () => {
    if (!billInfo) return;
    setShowConfirmation(true);
  };

  const confirmPayment = () => {
    // In real app, process the payment
    console.log('Processing bill payment:', { provider, billInfo });
    
    // Navigate to success screen
    navigate('/pay-bills', { 
      state: { 
        message: `Successfully paid ${currentProvider.name} bill of $${billInfo?.currentBill}` 
      }
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'current': return 'text-green-600 bg-green-100';
      case 'overdue': return 'text-red-600 bg-red-100';
      case 'paid': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric',
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (showConfirmation && billInfo) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
        <Header
          title="Confirm Payment"
          showBack
          onBackClick={() => setShowConfirmation(false)}
          showMenu={false}
        />

        <div className="px-4 py-6 space-y-6">
          {/* Confirmation Details */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <div className="text-center mb-6">
              <div className={`w-16 h-16 ${currentProvider.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <Calendar size={32} className="text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Confirm {currentProvider.name} Bill Payment
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Provider</span>
                <span className="font-medium text-gray-900 dark:text-white">{currentProvider.name}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Account Number</span>
                <span className="font-medium text-gray-900 dark:text-white">{billInfo.accountNumber}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Customer Name</span>
                <span className="font-medium text-gray-900 dark:text-white">{billInfo.customerName}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Bill Period</span>
                <span className="font-medium text-gray-900 dark:text-white">{billInfo.billPeriod}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Due Date</span>
                <span className="font-medium text-gray-900 dark:text-white">{formatDate(billInfo.dueDate)}</span>
              </div>
              
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600 dark:text-gray-400">Transaction Fee</span>
                <span className="font-medium text-gray-900 dark:text-white">$0.00</span>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-blue-900 dark:text-blue-200">Total</span>
                  <span className="font-bold text-xl text-blue-900 dark:text-blue-200">${billInfo.currentBill.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button onClick={confirmPayment} className="w-full">
              <CheckCircle size={20} className="mr-2" />
              Confirm Payment
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => setShowConfirmation(false)}
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title={`${currentProvider.name} Monthly Bill`}
        showBack
        onBackClick={() => navigate(`/pay-bills/telecom/${provider}`)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Provider Header */}
        <div className={`${currentProvider.color} rounded-2xl p-6 text-white`}>
          <div className="flex items-center space-x-4">
            <div className="text-4xl">{currentProvider.logo}</div>
            <div>
              <h2 className="text-xl font-bold">{currentProvider.name} Monthly Bill</h2>
              <p className="text-white/80">Pay your recurring monthly charges</p>
            </div>
          </div>
        </div>

        {/* Account Number Input */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Account Information
          </h3>
          
          <Input
            type="text"
            label="Account Number"
            placeholder="Enter your account number"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            leftIcon={<CreditCard size={20} />}
          />

          <div className="mt-4">
            <Button
              onClick={lookupBill}
              disabled={!accountNumber || isLoading}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Clock size={16} className="mr-2 animate-spin" />
                  Looking up bill...
                </>
              ) : (
                'Lookup Bill'
              )}
            </Button>
          </div>
        </div>

        {/* Bill Information */}
        {billInfo && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Bill Details
              </h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(billInfo.status)}`}>
                {billInfo.status.charAt(0).toUpperCase() + billInfo.status.slice(1)}
              </span>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Customer Name</span>
                <span className="font-medium text-gray-900 dark:text-white">{billInfo.customerName}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Account Number</span>
                <span className="font-medium text-gray-900 dark:text-white">{billInfo.accountNumber}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Bill Period</span>
                <span className="font-medium text-gray-900 dark:text-white">{billInfo.billPeriod}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Due Date</span>
                <span className="font-medium text-gray-900 dark:text-white">{formatDate(billInfo.dueDate)}</span>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-blue-900 dark:text-blue-200">Amount Due</span>
                  <span className="font-bold text-2xl text-blue-900 dark:text-blue-200">${billInfo.currentBill.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Bill Status Alert */}
            {billInfo.status === 'overdue' && (
              <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
                <div className="flex items-center space-x-2">
                  <AlertCircle size={20} className="text-red-600 dark:text-red-400" />
                  <p className="text-red-800 dark:text-red-300 font-medium">
                    This bill is overdue. Please pay immediately to avoid service disruption.
                  </p>
                </div>
              </div>
            )}

            {/* Pay Button */}
            <div className="mt-6">
              <Button onClick={payBill} className="w-full">
                Pay ${billInfo.currentBill.toFixed(2)}
              </Button>
            </div>
          </div>
        )}

        {/* Recent Bills */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Bills
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700">
              View All
            </button>
          </div>
          
          <div className="space-y-3">
            {/* Example recent bills */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <FileText size={16} className="text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">November 2024</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Paid on Dec 12, 2024</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">$42.50</p>
                <p className="text-sm text-green-600">Paid</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <FileText size={16} className="text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">October 2024</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Paid on Nov 10, 2024</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">$38.75</p>
                <p className="text-sm text-green-600">Paid</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
