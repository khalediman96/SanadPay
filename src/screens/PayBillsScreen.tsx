/* Pay Bills screen with bill categories and payment management - src/screens/PayBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Zap, 
  Phone, 
  Wifi, 
  Car, 
  Home, 
  GraduationCap, 
  CreditCard,
  Clock,
  Search,
  Star,
  AlertCircle,
  Building,
  ShoppingBag,
  Bus,
  Heart,
  Fuel,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { Header } from '../components/common/Header';

interface Bill {
  id: string;
  name: string;
  category: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  logo?: string;
}

interface BillCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  count: number;
  subcategories?: BillSubcategory[];
}

interface BillSubcategory {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  count: number;
  route: string;
}

export const PayBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'categories' | 'bills' | 'history'>('categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const billCategories: BillCategory[] = [
    { 
      id: 'utilities', 
      name: 'Utilities', 
      icon: Zap, 
      color: 'text-yellow-600', 
      bg: 'bg-yellow-100', 
      count: 6,
      subcategories: [
        { id: 'electricity', name: 'Electricity', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-100', count: 2, route: '/pay-bills/electricity' },
        { id: 'water-gas', name: 'Water & Gas', icon: Zap, color: 'text-blue-600', bg: 'bg-blue-100', count: 3, route: '/pay-bills/utilities' },
        { id: 'internet', name: 'Internet & WiFi', icon: Wifi, color: 'text-green-600', bg: 'bg-green-100', count: 1, route: '/pay-bills/internet' }
      ]
    },
    { 
      id: 'telecom', 
      name: 'Mobile & Telecom', 
      icon: Phone, 
      color: 'text-blue-600', 
      bg: 'bg-blue-100', 
      count: 4,
      subcategories: [
        { id: 'mtn', name: 'MTN', icon: Phone, color: 'text-yellow-600', bg: 'bg-yellow-100', count: 2, route: '/pay-bills/telecom/mtn' },
        { id: 'zain', name: 'Zain', icon: Phone, color: 'text-purple-600', bg: 'bg-purple-100', count: 1, route: '/pay-bills/telecom/zain' },
        { id: 'orange', name: 'Orange', icon: Phone, color: 'text-orange-600', bg: 'bg-orange-100', count: 1, route: '/pay-bills/telecom/orange' }
      ]
    },
    { id: 'insurance', name: 'Insurance', icon: Car, color: 'text-purple-600', bg: 'bg-purple-100', count: 2 },
    { id: 'rent', name: 'Rent/Mortgage', icon: Home, color: 'text-orange-600', bg: 'bg-orange-100', count: 1 },
    { id: 'education', name: 'Education', icon: GraduationCap, color: 'text-indigo-600', bg: 'bg-indigo-100', count: 1 },
    { id: 'credit', name: 'Credit Cards', icon: CreditCard, color: 'text-red-600', bg: 'bg-red-100', count: 3 },
    { id: 'government', name: 'Government Services', icon: Building, color: 'text-blue-600', bg: 'bg-blue-100', count: 2 },
    { id: 'shopping', name: 'Online Shopping', icon: ShoppingBag, color: 'text-pink-600', bg: 'bg-pink-100', count: 4 },
    { id: 'transportation', name: 'Transportation', icon: Bus, color: 'text-green-600', bg: 'bg-green-100', count: 3 },
    { id: 'donations', name: 'Donations', icon: Heart, color: 'text-red-600', bg: 'bg-red-100', count: 2 },
    { id: 'fuel', name: 'Fuel & Gas Stations', icon: Fuel, color: 'text-orange-600', bg: 'bg-orange-100', count: 1 },
  ];

  const recentBills: Bill[] = [
    { 
      id: '1', 
      name: 'Electric Company', 
      category: 'utilities', 
      amount: 89.50, 
      dueDate: '2024-01-15', 
      status: 'pending' 
    },
    { 
      id: '2', 
      name: 'Verizon Wireless', 
      category: 'telecom', 
      amount: 65.00, 
      dueDate: '2024-01-18', 
      status: 'pending' 
    },
    { 
      id: '3', 
      name: 'Netflix', 
      category: 'entertainment', 
      amount: 15.99, 
      dueDate: '2024-01-12', 
      status: 'paid' 
    },
    { 
      id: '4', 
      name: 'Capital One Credit', 
      category: 'credit', 
      amount: 156.78, 
      dueDate: '2024-01-10', 
      status: 'overdue' 
    },
  ];

  const upcomingBills = recentBills.filter(bill => bill.status === 'pending');
  const overdueBills = recentBills.filter(bill => bill.status === 'overdue');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'overdue': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const renderCategoriesTab = () => {
    // If a category with subcategories is selected, show the subcategories
    if (selectedCategory) {
      const category = billCategories.find(c => c.id === selectedCategory);
      if (category?.subcategories) {
        return (
          <div className="space-y-6">
            {/* Back navigation */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
              >
                <ArrowLeft size={20} />
                <span>Back to Categories</span>
              </button>
            </div>

            {/* Category header */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${category.bg}`}>
                  <category.icon size={24} className={category.color} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{category.name}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{category.count} services available</p>
                </div>
              </div>
            </div>

            {/* Subcategories */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {category.name} Services
              </h3>
              <div className="space-y-3">
                {category.subcategories.map((subcategory) => {
                  const SubIcon = subcategory.icon;
                  return (
                    <button
                      key={subcategory.id}
                      className="w-full bg-white dark:bg-gray-800 p-4 rounded-xl hover:shadow-md transition-shadow text-left flex items-center justify-between"
                      onClick={() => navigate(subcategory.route)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${subcategory.bg}`}>
                          <SubIcon size={20} className={subcategory.color} />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{subcategory.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{subcategory.count} accounts</p>
                        </div>
                      </div>
                      <ChevronRight size={20} className="text-gray-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      }
    }

    // Default view - show main categories
    return (
      <div className="space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 dark:text-blue-400">Upcoming</p>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{upcomingBills.length}</p>
              </div>
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600 dark:text-red-400">Overdue</p>
                <p className="text-2xl font-bold text-red-700 dark:text-red-300">{overdueBills.length}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        {/* Bill Categories */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Bill Categories
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {billCategories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  className="bg-white dark:bg-gray-800 p-4 rounded-xl hover:shadow-md transition-shadow text-left relative"
                  onClick={() => {
                    // If category has subcategories, show them; otherwise navigate directly
                    if (category.subcategories) {
                      setSelectedCategory(category.id);
                    } else {
                      // Navigate to appropriate screen based on category
                      switch (category.id) {
                        case 'insurance':
                          navigate('/pay-bills/insurance');
                          break;
                        case 'rent':
                          navigate('/pay-bills/rent-mortgage');
                          break;
                        case 'education':
                          navigate('/pay-bills/education');
                          break;
                        case 'credit':
                          navigate('/pay-bills/credit-cards');
                          break;
                        case 'government':
                          navigate('/pay-bills/government');
                          break;
                        case 'shopping':
                          navigate('/pay-bills/online-shopping');
                          break;
                        case 'transportation':
                          navigate('/pay-bills/transportation');
                          break;
                        case 'donations':
                          navigate('/pay-bills/donations');
                          break;
                        case 'fuel':
                          navigate('/pay-bills/fuel');
                          break;
                        default:
                          console.log(`Navigate to ${category.name} bills`);
                      }
                    }
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${category.bg}`}>
                      <Icon size={24} className={category.color} />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                      {category.subcategories && (
                        <ChevronRight size={16} className="text-gray-400" />
                      )}
                    </div>
                  </div>
                  <h4 className="font-medium text-gray-900 dark:text-white">{category.name}</h4>
                  {category.subcategories && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {category.subcategories.length} services
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderBillsTab = () => (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search bills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Overdue Bills */}
      {overdueBills.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-red-600 mb-4 flex items-center gap-2">
            <AlertCircle size={20} />
            Overdue Bills
          </h3>
          <div className="space-y-3">
            {overdueBills.map((bill) => (
              <div key={bill.id} className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">{bill.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Due: {formatDate(bill.dueDate)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">${bill.amount}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(bill.status)}`}>
                      {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Bills */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Upcoming Bills
        </h3>
        <div className="space-y-3">
          {upcomingBills.map((bill) => (
            <div key={bill.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <Star size={16} className="text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{bill.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Due: {formatDate(bill.dueDate)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">${bill.amount}</p>
                  <button className="text-sm text-blue-600 hover:text-blue-700">
                    Pay Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderHistoryTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Payment History
        </h3>
        <button className="text-sm text-blue-600 hover:text-blue-700">
          Export
        </button>
      </div>
      
      <div className="space-y-3">
        {recentBills.filter(bill => bill.status === 'paid').map((bill) => (
          <div key={bill.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <Star size={16} className="text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">{bill.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Paid on {formatDate(bill.dueDate)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">${bill.amount}</p>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(bill.status)}`}>
                  Paid
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Pay Bills"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Tab Navigation */}
        <div className="flex bg-white dark:bg-gray-800 rounded-xl p-1">
          <button
            onClick={() => setActiveTab('categories')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'categories'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Categories
          </button>
          <button
            onClick={() => setActiveTab('bills')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'bills'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            My Bills
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'history'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            History
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'categories' && renderCategoriesTab()}
        {activeTab === 'bills' && renderBillsTab()}
        {activeTab === 'history' && renderHistoryTab()}
      </div>
    </div>
  );
};
