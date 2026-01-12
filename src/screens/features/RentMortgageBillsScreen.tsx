/* Rent and Mortgage Bills Screen - src/screens/features/RentMortgageBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  Building, 
  MapPin,
  DollarSign,
  Calendar,
  ArrowRight,
  Search,
  Clock,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface RentMortgagePayment {
  id: string;
  propertyName: string;
  type: 'rent' | 'mortgage';
  address: string;
  amount: number;
  dueDate: string;
  paymentMethod: string;
  landlord?: string;
  lender?: string;
  contactInfo: string;
  status: 'current' | 'overdue' | 'paid';
  color: string;
  bg: string;
}

export const RentMortgageBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const rentMortgagePayments: RentMortgagePayment[] = [
    {
      id: 'rent-1',
      propertyName: 'Downtown Apartment',
      type: 'rent',
      address: '123 Main St, Apt 4B',
      amount: 1850.00,
      dueDate: '2024-01-01',
      paymentMethod: 'Bank Transfer',
      landlord: 'Property Management LLC',
      contactInfo: '(555) 123-4567',
      status: 'current',
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      id: 'mortgage-1',
      propertyName: 'Family Home',
      type: 'mortgage',
      address: '456 Oak Avenue',
      amount: 2450.00,
      dueDate: '2024-01-15',
      paymentMethod: 'Auto Debit',
      lender: 'First National Bank',
      contactInfo: '(555) 987-6543',
      status: 'current',
      color: 'text-green-600',
      bg: 'bg-green-100'
    }
  ];

  const activePayments = rentMortgagePayments.filter(p => p.status !== 'paid');
  const filteredPayments = activePayments.filter(payment =>
    payment.propertyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (payment.landlord && payment.landlord.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (payment.lender && payment.lender.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handlePayment = (payment: RentMortgagePayment) => {
    console.log(`Making payment for ${payment.propertyName}`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const totalMonthlyPayments = activePayments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Rent & Mortgage"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search properties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Properties</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {activePayments.length}
                </p>
              </div>
              <Building className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Total</p>
                <p className="text-2xl font-bold text-green-600">
                  ${totalMonthlyPayments.toFixed(2)}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Properties */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Properties
          </h3>
          <div className="space-y-3">
            {filteredPayments.map((payment) => {
              const daysUntilDue = getDaysUntilDue(payment.dueDate);
              const isOverdue = daysUntilDue < 0 || payment.status === 'overdue';
              const isDueSoon = daysUntilDue <= 5 && daysUntilDue >= 0;

              return (
                <div
                  key={payment.id}
                  className={`bg-white dark:bg-gray-800 p-4 rounded-xl border-l-4 ${
                    isOverdue 
                      ? 'border-red-500' 
                      : isDueSoon 
                      ? 'border-yellow-500' 
                      : 'border-green-500'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${payment.bg}`}>
                        <Home size={24} className={payment.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {payment.propertyName}
                        </h4>
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <MapPin size={14} />
                          <span>{payment.address}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          {payment.type === 'rent' ? `Landlord: ${payment.landlord}` : `Lender: ${payment.lender}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {(isOverdue || isDueSoon) && (
                        <AlertTriangle 
                          size={20} 
                          className={isOverdue ? 'text-red-500' : 'text-yellow-500'} 
                        />
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        payment.type === 'rent' 
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                          : 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                      }`}>
                        {payment.type === 'rent' ? 'Rent' : 'Mortgage'}
                      </span>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Payment Method:</span>
                      <span className="text-gray-900 dark:text-white">{payment.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Contact:</span>
                      <span className="text-gray-900 dark:text-white">{payment.contactInfo}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xl font-bold text-gray-900 dark:text-white">
                        ${payment.amount.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                        <Clock size={14} />
                        <span>
                          Due {formatDate(payment.dueDate)}
                          <span className={`ml-1 ${
                            isOverdue 
                              ? 'text-red-600' 
                              : isDueSoon 
                              ? 'text-yellow-600' 
                              : 'text-green-600'
                          }`}>
                            ({isOverdue ? `${Math.abs(daysUntilDue)} days overdue` : `${daysUntilDue} days left`})
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => console.log(`View ${payment.propertyName} details`)}
                      >
                        <FileText size={16} />
                      </Button>
                      <Button
                        variant={isOverdue ? 'danger' : 'primary'}
                        size="sm"
                        onClick={() => handlePayment(payment)}
                      >
                        Pay Now
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Property Services
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Calendar size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Payment History
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <FileText size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Lease Details
              </span>
            </button>
          </div>
        </div>

        {/* Add New Property */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Add a new property payment
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Add new property')}
            >
              <span className="flex items-center gap-2">
                Add Property
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
