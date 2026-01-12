/* Insurance Bills Screen - src/screens/features/InsuranceBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Car, 
  Home, 
  Heart, 
  Shield,
  ArrowRight,
  Search,
  Clock,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface InsurancePolicy {
  id: string;
  name: string;
  type: 'auto' | 'home' | 'health' | 'life';
  icon: React.ElementType;
  color: string;
  bg: string;
  policyNumber: string;
  premium: number;
  dueDate: string;
  coverage: string;
  provider: string;
  status: 'active' | 'expired' | 'pending';
}

export const InsuranceBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const insurancePolicies: InsurancePolicy[] = [
    {
      id: 'auto-1',
      name: 'Auto Insurance',
      type: 'auto',
      icon: Car,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      policyNumber: 'AUTO-123456',
      premium: 156.78,
      dueDate: '2024-01-10',
      coverage: 'Full Coverage',
      provider: 'SafeDrive Insurance',
      status: 'active'
    },
    {
      id: 'home-1',
      name: 'Home Insurance',
      type: 'home',
      icon: Home,
      color: 'text-green-600',
      bg: 'bg-green-100',
      policyNumber: 'HOME-789012',
      premium: 89.50,
      dueDate: '2024-01-15',
      coverage: 'Comprehensive',
      provider: 'HomeSecure Insurance',
      status: 'active'
    },
    {
      id: 'health-1',
      name: 'Health Insurance',
      type: 'health',
      icon: Heart,
      color: 'text-red-600',
      bg: 'bg-red-100',
      policyNumber: 'HEALTH-345678',
      premium: 245.00,
      dueDate: '2024-01-20',
      coverage: 'Premium Plan',
      provider: 'HealthCare Plus',
      status: 'active'
    },
    {
      id: 'life-1',
      name: 'Life Insurance',
      type: 'life',
      icon: Shield,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      policyNumber: 'LIFE-901234',
      premium: 67.25,
      dueDate: '2024-01-25',
      coverage: 'Term Life',
      provider: 'LifeGuard Insurance',
      status: 'active'
    }
  ];

  const activePolicies = insurancePolicies.filter(p => p.status === 'active');
  const filteredPolicies = activePolicies.filter(policy =>
    policy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    policy.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
    policy.coverage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePayPremium = (policy: InsurancePolicy) => {
    // Navigate to payment screen with insurance premium details
    navigate('/send', {
      state: {
        paymentType: 'insurance',
        recipient: policy.name,
        amount: policy.premium,
        billDetails: {
          policyNumber: policy.policyNumber,
          coverage: policy.coverage,
          dueDate: policy.dueDate,
          policyId: policy.id
        },
        description: `Insurance premium payment for ${policy.name} - ${policy.coverage}`
      }
    });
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
      case 'auto': return 'Auto';
      case 'home': return 'Home';
      case 'health': return 'Health';
      case 'life': return 'Life';
      default: return 'Insurance';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Insurance"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search insurance policies..."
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Active Policies</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {activePolicies.length}
                </p>
              </div>
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Premiums</p>
                <p className="text-2xl font-bold text-green-600">
                  ${activePolicies.reduce((sum, p) => sum + p.premium, 0).toFixed(2)}
                </p>
              </div>
              <Clock className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Insurance Policies */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Insurance Policies
          </h3>
          <div className="space-y-3">
            {filteredPolicies.map((policy) => {
              const Icon = policy.icon;
              const daysUntilDue = getDaysUntilDue(policy.dueDate);
              const isOverdue = daysUntilDue < 0;
              const isDueSoon = daysUntilDue <= 7 && daysUntilDue >= 0;

              return (
                <div
                  key={policy.id}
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
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${policy.bg}`}>
                        <Icon size={24} className={policy.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {policy.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {policy.provider} • {policy.coverage}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Policy: {policy.policyNumber}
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
                        policy.status === 'active' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
                      }`}>
                        {getTypeLabel(policy.type)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        ${policy.premium.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                        <Clock size={14} />
                        <span>
                          Due {formatDate(policy.dueDate)}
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
                        onClick={() => console.log(`View ${policy.name} details`)}
                      >
                        <FileText size={16} />
                      </Button>
                      <Button
                        variant={isOverdue ? 'danger' : 'primary'}
                        size="sm"
                        onClick={() => handlePayPremium(policy)}
                      >
                        Pay Premium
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
            Insurance Services
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <FileText size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Claims
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Shield size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Coverage
              </span>
            </button>
          </div>
        </div>

        {/* Add New Policy */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Add a new insurance policy
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Add new insurance policy')}
            >
              <span className="flex items-center gap-2">
                Add Policy
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
