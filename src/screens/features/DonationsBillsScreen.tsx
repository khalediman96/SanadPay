/* Donations Bills Screen - src/screens/features/DonationsBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, 
  Users, 
  Globe,
  GraduationCap,
  TreePine,
  Calendar,
  Clock,
  ArrowRight,
  Search,
  AlertTriangle,
  CheckCircle,
  TrendingUp
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface Donation {
  id: string;
  organizationName: string;
  cause: 'health' | 'education' | 'environment' | 'humanitarian' | 'animal_welfare' | 'religious';
  donationType: 'monthly' | 'one_time' | 'annual' | 'pledge';
  amount: number;
  nextDueDate?: string;
  lastDonationDate?: string;
  totalDonated: number;
  description: string;
  status: 'active' | 'paused' | 'completed' | 'pending';
  icon: React.ElementType;
  color: string;
  bg: string;
  taxDeductible: boolean;
  website?: string;
}

export const DonationsBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCause, setFilterCause] = useState<string>('all');

  const donations: Donation[] = [
    {
      id: 'donation-1',
      organizationName: 'World Health Foundation',
      cause: 'health',
      donationType: 'monthly',
      amount: 25.00,
      nextDueDate: '2024-01-15',
      lastDonationDate: '2023-12-15',
      totalDonated: 300.00,
      description: 'Supporting global health initiatives and medical research',
      status: 'active',
      icon: Heart,
      color: 'text-red-600',
      bg: 'bg-red-100',
      taxDeductible: true,
      website: 'worldhealth.org'
    },
    {
      id: 'donation-2',
      organizationName: 'Education for All',
      cause: 'education',
      donationType: 'monthly',
      amount: 50.00,
      nextDueDate: '2024-01-20',
      lastDonationDate: '2023-12-20',
      totalDonated: 600.00,
      description: 'Providing education opportunities for underprivileged children',
      status: 'active',
      icon: GraduationCap,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      taxDeductible: true,
      website: 'educationforall.org'
    },
    {
      id: 'donation-3',
      organizationName: 'Green Earth Initiative',
      cause: 'environment',
      donationType: 'annual',
      amount: 200.00,
      nextDueDate: '2024-03-15',
      lastDonationDate: '2023-03-15',
      totalDonated: 800.00,
      description: 'Environmental conservation and climate change action',
      status: 'active',
      icon: TreePine,
      color: 'text-green-600',
      bg: 'bg-green-100',
      taxDeductible: true,
      website: 'greenearth.org'
    },
    {
      id: 'donation-4',
      organizationName: 'Humanitarian Relief Network',
      cause: 'humanitarian',
      donationType: 'one_time',
      amount: 100.00,
      lastDonationDate: '2024-01-05',
      totalDonated: 100.00,
      description: 'Emergency relief for disaster-affected communities',
      status: 'completed',
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      taxDeductible: true,
      website: 'humanitarianrelief.org'
    },
    {
      id: 'donation-5',
      organizationName: 'Local Community Center',
      cause: 'humanitarian',
      donationType: 'pledge',
      amount: 500.00,
      nextDueDate: '2024-01-30',
      totalDonated: 0.00,
      description: 'Supporting local community programs and events',
      status: 'pending',
      icon: Heart,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      taxDeductible: true
    }
  ];

  const filteredDonations = donations.filter(donation => {
    const matchesSearch = donation.organizationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         donation.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterCause === 'all' || donation.cause === filterCause;
    
    return matchesSearch && matchesFilter;
  });

  const handleDonate = (donation: Donation) => {
    console.log(`Making donation to ${donation.organizationName}`);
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

  const getCauseLabel = (cause: string) => {
    switch (cause) {
      case 'health': return 'Health';
      case 'education': return 'Education';
      case 'environment': return 'Environment';
      case 'humanitarian': return 'Humanitarian';
      case 'animal_welfare': return 'Animal Welfare';
      case 'religious': return 'Religious';
      default: return 'Other';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'paused': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'completed': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'pending': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const activeDonations = donations.filter(d => d.status === 'active');
  const totalMonthlyCommitment = activeDonations
    .filter(d => d.donationType === 'monthly')
    .reduce((sum, d) => sum + d.amount, 0);
  const totalDonatedThisYear = donations.reduce((sum, d) => sum + d.totalDonated, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Donations"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search organizations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Causes' },
            { id: 'health', label: 'Health' },
            { id: 'education', label: 'Education' },
            { id: 'environment', label: 'Environment' },
            { id: 'humanitarian', label: 'Humanitarian' }
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setFilterCause(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterCause === filter.id
                  ? 'bg-red-600 text-white'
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Giving</p>
                <p className="text-2xl font-bold text-red-600">
                  ${totalMonthlyCommitment.toFixed(2)}
                </p>
              </div>
              <Heart className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Impact</p>
                <p className="text-2xl font-bold text-green-600">
                  ${totalDonatedThisYear.toFixed(2)}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Donations List */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Giving Portfolio
          </h3>
          <div className="space-y-3">
            {filteredDonations.map((donation) => {
              const daysUntilDue = donation.nextDueDate ? getDaysUntilDue(donation.nextDueDate) : null;
              const isOverdue = daysUntilDue !== null && daysUntilDue < 0;
              const isDueSoon = daysUntilDue !== null && daysUntilDue <= 7 && daysUntilDue >= 0;
              const Icon = donation.icon;

              return (
                <div
                  key={donation.id}
                  className={`bg-white dark:bg-gray-800 p-4 rounded-xl ${
                    donation.status === 'active' && donation.nextDueDate ? `border-l-4 ${
                      isOverdue 
                        ? 'border-red-500' 
                        : isDueSoon 
                        ? 'border-yellow-500' 
                        : 'border-green-500'
                    }` : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${donation.bg}`}>
                        <Icon size={24} className={donation.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {donation.organizationName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {donation.description}
                        </p>
                        {donation.website && (
                          <p className="text-xs text-blue-500 hover:text-blue-700 cursor-pointer">
                            {donation.website}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {donation.status === 'active' && donation.nextDueDate && (isOverdue || isDueSoon) && (
                        <AlertTriangle 
                          size={20} 
                          className={isOverdue ? 'text-red-500' : 'text-yellow-500'} 
                        />
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(donation.status)}`}>
                        {getCauseLabel(donation.cause)}
                      </span>
                    </div>
                  </div>

                  {/* Donation Details */}
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg mb-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Donation Type</p>
                        <p className="font-semibold text-gray-900 dark:text-white capitalize">
                          {donation.donationType.replace('_', ' ')}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Total Donated</p>
                        <p className="font-semibold text-green-600">${donation.totalDonated.toFixed(2)}</p>
                      </div>
                      {donation.lastDonationDate && (
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Last Donation</p>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {formatDate(donation.lastDonationDate)}
                          </p>
                        </div>
                      )}
                      {donation.taxDeductible && (
                        <div>
                          <p className="text-gray-600 dark:text-gray-400">Tax Status</p>
                          <div className="flex items-center gap-1">
                            <CheckCircle size={14} className="text-green-600" />
                            <span className="text-xs text-green-600">Tax Deductible</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        ${donation.amount.toFixed(2)}
                        {donation.donationType === 'monthly' && (
                          <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                            / month
                          </span>
                        )}
                      </p>
                      {donation.nextDueDate && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <Clock size={14} />
                          <span>
                            Next: {formatDate(donation.nextDueDate)}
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
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => console.log(`View ${donation.organizationName} impact`)}
                      >
                        Impact
                      </Button>
                      {(donation.status === 'active' || donation.status === 'pending') && (
                        <Button
                          variant={isOverdue ? 'danger' : 'primary'}
                          size="sm"
                          onClick={() => handleDonate(donation)}
                        >
                          {donation.status === 'pending' ? 'Complete' : 'Donate'}
                        </Button>
                      )}
                      {donation.status === 'completed' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => console.log(`Donate again to ${donation.organizationName}`)}
                        >
                          Donate Again
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Giving Tools */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Giving Tools
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <TrendingUp size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Impact Report
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Calendar size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Tax Documents
              </span>
            </button>
          </div>
        </div>

        {/* Discover Causes */}
        <div className="bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 p-4 rounded-xl border border-red-200 dark:border-red-800">
          <div className="flex items-center gap-3 mb-3">
            <Globe className="w-8 h-8 text-red-600" />
            <div>
              <h4 className="font-semibold text-red-900 dark:text-red-300">
                Discover New Causes
              </h4>
              <p className="text-sm text-red-700 dark:text-red-400">
                Find organizations that align with your values
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-red-300 text-red-700 hover:bg-red-100 dark:border-red-600 dark:text-red-400 dark:hover:bg-red-900/30"
          >
            Explore Causes
          </Button>
        </div>

        {/* Add New Donation */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Support a new cause
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Add new donation')}
            >
              <span className="flex items-center gap-2">
                Add Donation
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
