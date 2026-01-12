/* Government Services Bills Screen - src/screens/features/GovernmentBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building, 
  FileText, 
  Shield,
  Scale,
  ArrowRight,
  Search,
  Clock,
  AlertTriangle,
  CheckCircle,
  Users
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface GovernmentService {
  id: string;
  serviceName: string;
  department: string;
  type: 'tax' | 'license' | 'permit' | 'fine' | 'registration' | 'document';
  referenceNumber: string;
  amount: number;
  dueDate: string;
  description: string;
  status: 'pending' | 'paid' | 'overdue' | 'processing';
  icon: React.ElementType;
  color: string;
  bg: string;
}

export const GovernmentBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const governmentServices: GovernmentService[] = [
    {
      id: 'tax-1',
      serviceName: 'Property Tax',
      department: 'Department of Revenue',
      type: 'tax',
      referenceNumber: 'PT2024001234',
      amount: 1250.00,
      dueDate: '2024-01-31',
      description: 'Annual property tax for residential property',
      status: 'pending',
      icon: Building,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      id: 'license-1',
      serviceName: 'Business License Renewal',
      department: 'Business Registration Office',
      type: 'license',
      referenceNumber: 'BL2024005678',
      amount: 350.00,
      dueDate: '2024-01-20',
      description: 'Annual business license renewal fee',
      status: 'pending',
      icon: FileText,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      id: 'fine-1',
      serviceName: 'Traffic Violation Fine',
      department: 'Traffic Police Department',
      type: 'fine',
      referenceNumber: 'TF2024000123',
      amount: 125.00,
      dueDate: '2024-01-15',
      description: 'Speeding violation fine',
      status: 'overdue',
      icon: Shield,
      color: 'text-red-600',
      bg: 'bg-red-100'
    },
    {
      id: 'permit-1',
      serviceName: 'Building Permit',
      department: 'Urban Planning Department',
      type: 'permit',
      referenceNumber: 'BP2024002468',
      amount: 750.00,
      dueDate: '2024-01-25',
      description: 'Construction permit for home renovation',
      status: 'pending',
      icon: Building,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      id: 'reg-1',
      serviceName: 'Vehicle Registration',
      department: 'Motor Vehicle Administration',
      type: 'registration',
      referenceNumber: 'VR2024003579',
      amount: 85.00,
      dueDate: '2024-01-18',
      description: 'Annual vehicle registration renewal',
      status: 'paid',
      icon: Users,
      color: 'text-indigo-600',
      bg: 'bg-indigo-100'
    }
  ];

  const activeServices = governmentServices.filter(s => s.status !== 'paid');
  const filteredServices = activeServices.filter(service =>
    service.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.referenceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePayService = (service: GovernmentService) => {
    // Navigate to payment screen with government service details
    navigate('/send', {
      state: {
        paymentType: 'government',
        recipient: service.department,
        amount: service.amount,
        billDetails: {
          serviceName: service.serviceName,
          referenceNumber: service.referenceNumber,
          serviceType: service.type,
          dueDate: service.dueDate,
          serviceId: service.id
        },
        description: `${service.serviceName} - ${service.department}`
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'overdue': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400';
      case 'processing': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'tax': return 'Tax';
      case 'license': return 'License';
      case 'permit': return 'Permit';
      case 'fine': return 'Fine';
      case 'registration': return 'Registration';
      case 'document': return 'Document';
      default: return 'Service';
    }
  };

  const totalDue = activeServices.reduce((sum, service) => sum + service.amount, 0);
  const overdueCount = activeServices.filter(s => s.status === 'overdue').length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Government Services"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search government services..."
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Due</p>
                <p className="text-2xl font-bold text-blue-600">
                  ${totalDue.toFixed(2)}
                </p>
              </div>
              <Building className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Overdue Items</p>
                <p className="text-2xl font-bold text-red-600">
                  {overdueCount}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        {/* Government Services */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Government Services & Payments
          </h3>
          <div className="space-y-3">
            {filteredServices.map((service) => {
              const daysUntilDue = getDaysUntilDue(service.dueDate);
              const isOverdue = daysUntilDue < 0 || service.status === 'overdue';
              const isDueSoon = daysUntilDue <= 7 && daysUntilDue >= 0;
              const Icon = service.icon;

              return (
                <div
                  key={service.id}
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
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${service.bg}`}>
                        <Icon size={24} className={service.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {service.serviceName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {service.department}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Ref: {service.referenceNumber}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {(isOverdue || isDueSoon) && service.status !== 'paid' && (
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

                  {/* Service Description */}
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg mb-3">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xl font-bold text-gray-900 dark:text-white">
                        ${service.amount.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                        <Clock size={14} />
                        <span>
                          Due {formatDate(service.dueDate)}
                          {service.status !== 'paid' && (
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
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => console.log(`View ${service.serviceName} details`)}
                      >
                        <FileText size={16} />
                      </Button>
                      {service.status !== 'paid' && (
                        <Button
                          variant={isOverdue ? 'danger' : 'primary'}
                          size="sm"
                          onClick={() => handlePayService(service)}
                        >
                          Pay Now
                        </Button>
                      )}
                      {service.status === 'paid' && (
                        <div className="flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/20 rounded-lg">
                          <CheckCircle size={16} className="text-green-600" />
                          <span className="text-sm font-medium text-green-700 dark:text-green-400">Paid</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Government Resources */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Government Resources
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <FileText size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Forms & Documents
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Scale size={20} className="text-purple-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Legal Services
              </span>
            </button>
          </div>
        </div>

        {/* Citizen Services Info */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3 mb-3">
            <Building className="w-8 h-8 text-blue-600" />
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-300">
                Citizen Services Portal
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                Access all government services online
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:text-blue-400 dark:hover:bg-blue-900/30"
          >
            Visit Portal
          </Button>
        </div>

        {/* Request New Service */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Request a new government service
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Request new government service')}
            >
              <span className="flex items-center gap-2">
                Request Service
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
