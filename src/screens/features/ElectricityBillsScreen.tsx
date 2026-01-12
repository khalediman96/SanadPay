/* Electricity Bills Screen - src/screens/features/ElectricityBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Zap, 
  AlertTriangle,
  Home,
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface MeterType {
  id: string;
  name: string;
  description: string;
}

interface ElectricityPayment {
  meterNumber: string;
  meterType: string;
  amount: number;
}

export const ElectricityBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [meterNumber, setMeterNumber] = useState('');
  const [selectedMeterType, setSelectedMeterType] = useState('');
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Meter types commonly used in Sudan
  const meterTypes: MeterType[] = [
    { id: 'prepaid', name: 'Prepaid Meter', description: 'Pay in advance for electricity units' },
    { id: 'postpaid', name: 'Postpaid Meter', description: 'Monthly billing meter' },
    { id: 'industrial', name: 'Industrial Meter', description: 'For commercial and industrial use' },
    { id: 'residential', name: 'Residential Meter', description: 'Standard home electricity meter' }
  ];

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!meterNumber.trim()) {
      newErrors.meterNumber = 'Meter number is required';
    } else if (meterNumber.length < 8) {
      newErrors.meterNumber = 'Meter number must be at least 8 digits';
    }

    if (!selectedMeterType) {
      newErrors.meterType = 'Please select a meter type';
    }

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    } else if (parseFloat(amount) < 10) {
      newErrors.amount = 'Minimum payment amount is 10 SDG';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayBill = () => {
    if (!validateForm()) return;

    const paymentData: ElectricityPayment = {
      meterNumber: meterNumber.trim(),
      meterType: selectedMeterType,
      amount: parseFloat(amount)
    };

    // Navigate to payment screen with electricity bill details
    navigate('/send', {
      state: {
        paymentType: 'electricity',
        recipient: 'Sudan Electricity Distribution Company',
        amount: paymentData.amount,
        billDetails: {
          meterNumber: paymentData.meterNumber,
          meterType: meterTypes.find(m => m.id === paymentData.meterType)?.name,
          paymentMethod: 'meter_topup'
        },
        description: `Electricity payment for meter ${paymentData.meterNumber}`
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Electricity Payment"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Payment Form */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
              <Zap className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Pay Electricity Bill
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Enter your meter details to pay
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Meter Number Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Meter Number
              </label>
              <input
                type="text"
                value={meterNumber}
                onChange={(e) => setMeterNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter your meter number"
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                  errors.meterNumber 
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                }`}
                maxLength={12}
              />
              {errors.meterNumber && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.meterNumber}
                </p>
              )}
            </div>

            {/* Meter Type Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Meter Type
              </label>
              <select
                value={selectedMeterType}
                onChange={(e) => setSelectedMeterType(e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                  errors.meterType 
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                } text-gray-900 dark:text-white`}
              >
                <option value="">Select meter type</option>
                {meterTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name} - {type.description}
                  </option>
                ))}
              </select>
              {errors.meterType && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.meterType}
                </p>
              )}
            </div>

            {/* Amount Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Amount (SDG)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount to pay"
                min="10"
                step="0.01"
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                  errors.amount 
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                }`}
              />
              {errors.amount && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.amount}
                </p>
              )}
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Minimum amount: 10 SDG
              </p>
            </div>

            {/* Pay Button */}
            <Button
              onClick={handlePayBill}
              className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-4 text-lg font-semibold"
              disabled={!meterNumber || !selectedMeterType || !amount}
            >
              Pay Now
            </Button>
          </div>
        </div>

        {/* Quick Amount Buttons */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Amount Selection
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {[50, 100, 200, 500, 1000, 2000].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/20 transition-colors"
              >
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {quickAmount} SDG
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Meter Information */}
        <div className="bg-gradient-to-r from-blue-50 to-yellow-50 dark:from-blue-900/20 dark:to-yellow-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3 mb-3">
            <Zap className="w-8 h-8 text-blue-600" />
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-300">
                Meter Information
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                Important details about your electricity meter
              </p>
            </div>
          </div>
          <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
            <li>• Prepaid meters: Credit is loaded instantly</li>
            <li>• Postpaid meters: Payment is applied to current bill</li>
            <li>• Keep your meter number safe for future payments</li>
            <li>• Contact customer service for meter issues</li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Need Help?
          </h3>
          <div className="grid grid-cols-1 gap-3">
            <button className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <div className="flex items-center gap-3">
                <Home className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Find My Meter Number
                </span>
              </div>
            </button>
            <button className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Report Meter Issue
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
