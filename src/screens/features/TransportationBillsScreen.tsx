/* Transportation Bills Screen - src/screens/features/TransportationBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bus, 
  Car, 
  Train,
  MapPin,
  Clock,
  ArrowRight,
  Search,
  AlertTriangle,
  CreditCard,
  Calendar,
  Route
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface TransportationService {
  id: string;
  serviceName: string;
  provider: string;
  type: 'public_transit' | 'rideshare' | 'car_payment' | 'parking' | 'toll' | 'fuel' | 'maintenance';
  amount: number;
  dueDate?: string;
  lastUsed?: string;
  accountNumber?: string;
  vehicleInfo?: string;
  status: 'active' | 'due' | 'overdue' | 'paid';
  icon: React.ElementType;
  color: string;
  bg: string;
  isRecurring: boolean;
  nextBillingDate?: string;
}

export const TransportationBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const transportationServices: TransportationService[] = [
    {
      id: 'transit-1',
      serviceName: 'Metro Transit Pass',
      provider: 'City Transit Authority',
      type: 'public_transit',
      amount: 95.00,
      dueDate: '2024-01-31',
      accountNumber: 'MT123456',
      status: 'due',
      icon: Bus,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      isRecurring: true,
      nextBillingDate: '2024-02-01'
    },
    {
      id: 'car-1',
      serviceName: 'Car Payment',
      provider: 'AutoFinance Bank',
      type: 'car_payment',
      amount: 485.00,
      dueDate: '2024-01-15',
      vehicleInfo: '2022 Honda Civic',
      accountNumber: 'AL789012',
      status: 'due',
      icon: Car,
      color: 'text-red-600',
      bg: 'bg-red-100',
      isRecurring: true,
      nextBillingDate: '2024-02-15'
    },
    {
      id: 'parking-1',
      serviceName: 'Monthly Parking',
      provider: 'Downtown Parking Garage',
      type: 'parking',
      amount: 180.00,
      dueDate: '2024-01-01',
      status: 'paid',
      icon: MapPin,
      color: 'text-green-600',
      bg: 'bg-green-100',
      isRecurring: true,
      nextBillingDate: '2024-02-01'
    },
    {
      id: 'rideshare-1',
      serviceName: 'Uber Credits',
      provider: 'Uber',
      type: 'rideshare',
      amount: 50.00,
      lastUsed: '2024-01-12',
      status: 'active',
      icon: Car,
      color: 'text-black',
      bg: 'bg-gray-100',
      isRecurring: false
    },
    {
      id: 'maintenance-1',
      serviceName: 'Vehicle Maintenance',
      provider: 'QuickFix Auto Service',
      type: 'maintenance',
      amount: 125.00,
      dueDate: '2024-01-20',
      vehicleInfo: '2022 Honda Civic - Oil Change',
      status: 'due',
      icon: Car,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      isRecurring: false
    },
    {
      id: 'train-1',
      serviceName: 'Train Pass',
      provider: 'National Railway',
      type: 'public_transit',
      amount: 150.00,
      dueDate: '2024-01-25',
      accountNumber: 'NR456789',
      status: 'due',
      icon: Train,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      isRecurring: true,
      nextBillingDate: '2024-02-25'
    }
  ];

  const filteredServices = transportationServices.filter(service => {
    const matchesSearch = service.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (service.vehicleInfo && service.vehicleInfo.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = filterType === 'all' || service.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const handlePayService = (service: TransportationService) => {
    console.log(`Paying for ${service.serviceName}`);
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

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'public_transit': return 'Public Transit';
      case 'rideshare': return 'Rideshare';
      case 'car_payment': return 'Car Payment';
      case 'parking': return 'Parking';
      case 'toll': return 'Tolls';
      case 'fuel': return 'Fuel';
      case 'maintenance': return 'Maintenance';
      default: return 'Transportation';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'due': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'overdue': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400';
      case 'paid': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const dueServices = transportationServices.filter(s => s.status === 'due' || s.status === 'overdue');
  const totalDue = dueServices.reduce((sum, service) => sum + service.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Transportation"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search transportation services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'public_transit', label: 'Public Transit' },
            { id: 'car_payment', label: 'Car Payments' },
            { id: 'parking', label: 'Parking' },
            { id: 'maintenance', label: 'Maintenance' }
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setFilterType(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterType === filter.id
                  ? 'bg-blue-600 text-white'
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Due This Month</p>
                <p className="text-2xl font-bold text-orange-600">
                  ${totalDue.toFixed(2)}
                </p>
              </div>
              <CreditCard className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Active Services</p>
                <p className="text-2xl font-bold text-blue-600">
                  {transportationServices.filter(s => s.status === 'active' || s.status === 'due').length}
                </p>
              </div>
              <Bus className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Transportation Services */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Transportation Services
          </h3>
          <div className="space-y-3">
            {filteredServices.map((service) => {
              const daysUntilDue = service.dueDate ? getDaysUntilDue(service.dueDate) : null;
              const isOverdue = daysUntilDue !== null && daysUntilDue < 0;
              const isDueSoon = daysUntilDue !== null && daysUntilDue <= 5 && daysUntilDue >= 0;
              const Icon = service.icon;

              return (
                <div
                  key={service.id}
                  className={`bg-white dark:bg-gray-800 p-4 rounded-xl ${
                    service.status === 'due' || service.status === 'overdue' ? `border-l-4 ${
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
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${service.bg}`}>
                        <Icon size={24} className={service.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {service.serviceName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {service.provider}
                        </p>
                        {service.vehicleInfo && (
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            {service.vehicleInfo}
                          </p>
                        )}
                        {service.accountNumber && (
                          <p className="text-xs text-gray-500 dark:text-gray-500">
                            Account: {service.accountNumber}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {(service.status === 'due' || service.status === 'overdue') && (isOverdue || isDueSoon) && (
                        <AlertTriangle 
                          size={20} 
                          className={isOverdue ? 'text-red-500' : 'text-yellow-500'} 
                        />
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                        {getTypeLabel(service.type)}
                      </span>
                    </div>
                  </div>

                  {/* Service Details */}
                  {service.isRecurring && (
                    <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg mb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Calendar size={14} />
                        <span>
                          Recurring service
                          {service.nextBillingDate && (
                            <span className="ml-1">• Next billing: {formatDate(service.nextBillingDate)}</span>
                          )}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        ${service.amount.toFixed(2)}
                      </p>
                      {service.dueDate && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <Clock size={14} />
                          <span>
                            Due {formatDate(service.dueDate)}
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
                      {service.lastUsed && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <Clock size={14} />
                          <span>Last used {formatDate(service.lastUsed)}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => console.log(`View ${service.serviceName} details`)}
                      >
                        <Route size={16} />
                      </Button>
                      {(service.status === 'due' || service.status === 'overdue') && (
                        <Button
                          variant={isOverdue ? 'danger' : 'primary'}
                          size="sm"
                          onClick={() => handlePayService(service)}
                        >
                          Pay Now
                        </Button>
                      )}
                      {service.status === 'active' && service.type === 'rideshare' && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => console.log(`Add credits to ${service.serviceName}`)}
                        >
                          Add Credits
                        </Button>
                      )}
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
            Transportation Tools
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <MapPin size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Route Planner
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Calendar size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Trip History
              </span>
            </button>
          </div>
        </div>

        {/* Mobility Tips */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 p-4 rounded-xl border border-green-200 dark:border-green-800">
          <div className="flex items-center gap-3 mb-3">
            <Bus className="w-8 h-8 text-green-600" />
            <div>
              <h4 className="font-semibold text-green-900 dark:text-green-300">
                Smart Mobility
              </h4>
              <p className="text-sm text-green-700 dark:text-green-400">
                Save money with eco-friendly transportation
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-green-300 text-green-700 hover:bg-green-100 dark:border-green-600 dark:text-green-400 dark:hover:bg-green-900/30"
          >
            View Options
          </Button>
        </div>

        {/* Add New Service */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Add a new transportation service
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Add new transportation service')}
            >
              <span className="flex items-center gap-2">
                Add Service
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
