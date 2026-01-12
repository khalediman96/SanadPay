/* Fuel and Gas Stations Bills Screen - src/screens/features/FuelGasStationsBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Fuel, 
  Car, 
  MapPin,
  CreditCard,
  TrendingUp,
  ArrowRight,
  Search,
  Clock,
  AlertTriangle,
  Star,
  Navigation
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface FuelAccount {
  id: string;
  stationName: string;
  brand: 'Shell' | 'Exxon' | 'BP' | 'Chevron' | 'Mobile' | 'Speedway' | 'Other';
  accountNumber?: string;
  cardNumber?: string;
  currentBalance: number;
  dueDate?: string;
  lastPurchase?: {
    date: string;
    amount: number;
    gallons: number;
    pricePerGallon: number;
    location: string;
  };
  monthlySpend: number;
  rewardsPoints?: number;
  fuelType: 'regular' | 'premium' | 'diesel' | 'electric';
  status: 'active' | 'due' | 'overdue' | 'suspended';
  color: string;
  bg: string;
  hasLoyaltyProgram: boolean;
}

export const FuelGasStationsBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBrand, setFilterBrand] = useState<string>('all');

  const fuelAccounts: FuelAccount[] = [
    {
      id: 'fuel-1',
      stationName: 'Shell Gas Station',
      brand: 'Shell',
      accountNumber: 'SH123456789',
      cardNumber: '****-****-****-1234',
      currentBalance: 89.45,
      dueDate: '2024-01-20',
      lastPurchase: {
        date: '2024-01-10',
        amount: 45.80,
        gallons: 12.5,
        pricePerGallon: 3.66,
        location: 'Shell Station - Main St'
      },
      monthlySpend: 156.30,
      rewardsPoints: 1240,
      fuelType: 'regular',
      status: 'due',
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
      hasLoyaltyProgram: true
    },
    {
      id: 'fuel-2',
      stationName: 'Exxon Mobile',
      brand: 'Exxon',
      accountNumber: 'EX987654321',
      cardNumber: '****-****-****-5678',
      currentBalance: 125.60,
      dueDate: '2024-01-15',
      lastPurchase: {
        date: '2024-01-08',
        amount: 52.30,
        gallons: 14.2,
        pricePerGallon: 3.68,
        location: 'Exxon - Downtown Plaza'
      },
      monthlySpend: 198.75,
      rewardsPoints: 850,
      fuelType: 'premium',
      status: 'due',
      color: 'text-red-600',
      bg: 'bg-red-100',
      hasLoyaltyProgram: true
    },
    {
      id: 'fuel-3',
      stationName: 'BP Connect',
      brand: 'BP',
      accountNumber: 'BP456789123',
      currentBalance: 67.20,
      dueDate: '2024-01-25',
      lastPurchase: {
        date: '2024-01-12',
        amount: 38.90,
        gallons: 10.8,
        pricePerGallon: 3.60,
        location: 'BP Connect - Highway 101'
      },
      monthlySpend: 134.50,
      rewardsPoints: 620,
      fuelType: 'regular',
      status: 'active',
      color: 'text-green-600',
      bg: 'bg-green-100',
      hasLoyaltyProgram: true
    },
    {
      id: 'fuel-4',
      stationName: 'Speedway',
      brand: 'Speedway',
      cardNumber: '****-****-****-9012',
      currentBalance: 45.80,
      dueDate: '2024-01-08',
      lastPurchase: {
        date: '2024-01-05',
        amount: 41.25,
        gallons: 11.5,
        pricePerGallon: 3.59,
        location: 'Speedway - Oak Street'
      },
      monthlySpend: 112.40,
      fuelType: 'regular',
      status: 'overdue',
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      hasLoyaltyProgram: false
    }
  ];

  const filteredAccounts = fuelAccounts.filter(account => {
    const matchesSearch = account.stationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         account.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (account.accountNumber && account.accountNumber.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = filterBrand === 'all' || account.brand.toLowerCase() === filterBrand.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  const handlePayBill = (account: FuelAccount) => {
    console.log(`Paying fuel bill for ${account.stationName}`);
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'due': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'overdue': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400';
      case 'suspended': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getFuelTypeIcon = (fuelType: string) => {
    switch (fuelType) {
      case 'electric': return '⚡';
      case 'diesel': return '🚛';
      case 'premium': return '⭐';
      default: return '⛽';
    }
  };

  const totalDue = fuelAccounts.filter(a => a.status === 'due' || a.status === 'overdue').reduce((sum, a) => sum + a.currentBalance, 0);
  const monthlyFuelSpend = fuelAccounts.reduce((sum, a) => sum + a.monthlySpend, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Fuel & Gas Stations"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search gas stations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Brands' },
            { id: 'shell', label: 'Shell' },
            { id: 'exxon', label: 'Exxon' },
            { id: 'bp', label: 'BP' },
            { id: 'speedway', label: 'Speedway' }
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setFilterBrand(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterBrand === filter.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Outstanding Balance</p>
                <p className="text-2xl font-bold text-red-600">
                  ${totalDue.toFixed(2)}
                </p>
              </div>
              <CreditCard className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Fuel Spend</p>
                <p className="text-2xl font-bold text-orange-600">
                  ${monthlyFuelSpend.toFixed(2)}
                </p>
              </div>
              <Fuel className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Fuel Accounts */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Fuel Accounts
          </h3>
          <div className="space-y-3">
            {filteredAccounts.map((account) => {
              const daysUntilDue = account.dueDate ? getDaysUntilDue(account.dueDate) : null;
              const isOverdue = daysUntilDue !== null && daysUntilDue < 0;
              const isDueSoon = daysUntilDue !== null && daysUntilDue <= 3 && daysUntilDue >= 0;

              return (
                <div
                  key={account.id}
                  className={`bg-white dark:bg-gray-800 p-4 rounded-xl ${
                    (account.status === 'due' || account.status === 'overdue') ? `border-l-4 ${
                      isOverdue 
                        ? 'border-red-500' 
                        : isDueSoon 
                        ? 'border-yellow-500' 
                        : 'border-blue-500'
                    }` : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${account.bg}`}>
                        <Fuel size={24} className={account.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {account.stationName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {account.brand}
                          {account.cardNumber && ` • ${account.cardNumber}`}
                        </p>
                        {account.accountNumber && (
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            Account: {account.accountNumber}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {(account.status === 'due' || account.status === 'overdue') && (isOverdue || isDueSoon) && (
                        <AlertTriangle 
                          size={20} 
                          className={isOverdue ? 'text-red-500' : 'text-yellow-500'} 
                        />
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(account.status)}`}>
                        {account.fuelType} {getFuelTypeIcon(account.fuelType)}
                      </span>
                    </div>
                  </div>

                  {/* Last Purchase Info */}
                  {account.lastPurchase && (
                    <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg mb-3">
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Last Purchase</p>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            ${account.lastPurchase.amount.toFixed(2)}
                          </p>
                          <p className="text-xs text-gray-500">
                            {account.lastPurchase.gallons} gal @ ${account.lastPurchase.pricePerGallon}/gal
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Location</p>
                          <p className="font-semibold text-gray-900 dark:text-white text-xs">
                            {account.lastPurchase.location}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatDate(account.lastPurchase.date)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Rewards Info */}
                  {account.hasLoyaltyProgram && account.rewardsPoints && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-blue-600 dark:text-blue-400">Rewards Points</p>
                          <p className="font-semibold text-blue-700 dark:text-blue-300">
                            {account.rewardsPoints.toLocaleString()} points
                          </p>
                        </div>
                        <Star className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        ${account.currentBalance.toFixed(2)}
                      </p>
                      {account.dueDate && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <Clock size={14} />
                          <span>
                            Due {formatDate(account.dueDate)}
                            {daysUntilDue !== null && (
                              <span className={`ml-1 ${
                                isOverdue 
                                  ? 'text-red-600' 
                                  : isDueSoon 
                                  ? 'text-yellow-600' 
                                  : 'text-green-600'
                              }`}>
                                ({isOverdue ? `${Math.abs(daysUntilDue)} days overdue` : `${daysUntilDue} days left`})
                              </span>
                            )}
                          </span>
                        </div>
                      )}
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        Monthly spend: ${account.monthlySpend.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => console.log(`Find nearby ${account.brand} stations`)}
                      >
                        <Navigation size={16} />
                      </Button>
                      {(account.status === 'due' || account.status === 'overdue') && (
                        <Button
                          variant={isOverdue ? 'danger' : 'primary'}
                          size="sm"
                          onClick={() => handlePayBill(account)}
                        >
                          Pay Now
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fuel Management Tools */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Fuel Management
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <TrendingUp size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Fuel Analytics
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <MapPin size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Find Stations
              </span>
            </button>
          </div>
        </div>

        {/* Fuel Savings Tips */}
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 p-4 rounded-xl border border-orange-200 dark:border-orange-800">
          <div className="flex items-center gap-3 mb-3">
            <Car className="w-8 h-8 text-orange-600" />
            <div>
              <h4 className="font-semibold text-orange-900 dark:text-orange-300">
                Fuel Savings Tips
              </h4>
              <p className="text-sm text-orange-700 dark:text-orange-400">
                Optimize your fuel efficiency and spending
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-orange-300 text-orange-700 hover:bg-orange-100 dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900/30"
          >
            View Tips
          </Button>
        </div>

        {/* Add New Fuel Account */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Add a new fuel station account
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Add new fuel account')}
            >
              <span className="flex items-center gap-2">
                Add Account
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
