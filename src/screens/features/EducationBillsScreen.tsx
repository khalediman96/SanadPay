/* Education Bills Screen - src/screens/features/EducationBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  BookOpen, 
  User,
  Calendar,
  DollarSign,
  ArrowRight,
  Search,
  Clock,
  AlertTriangle,
  FileText,
  School
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface EducationPayment {
  id: string;
  institutionName: string;
  type: 'tuition' | 'loan' | 'fees' | 'books';
  studentName: string;
  amount: number;
  dueDate: string;
  semester: string;
  accountNumber?: string;
  loanProvider?: string;
  status: 'current' | 'overdue' | 'paid';
  color: string;
  bg: string;
}

export const EducationBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const educationPayments: EducationPayment[] = [
    {
      id: 'tuition-1',
      institutionName: 'State University',
      type: 'tuition',
      studentName: 'John Doe',
      amount: 3500.00,
      dueDate: '2024-01-15',
      semester: 'Spring 2024',
      accountNumber: 'STU-123456',
      status: 'current',
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      id: 'loan-1',
      institutionName: 'Federal Student Aid',
      type: 'loan',
      studentName: 'John Doe',
      amount: 315.75,
      dueDate: '2024-01-10',
      semester: 'Monthly Payment',
      loanProvider: 'Department of Education',
      status: 'current',
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      id: 'fees-1',
      institutionName: 'Community College',
      type: 'fees',
      studentName: 'Jane Doe',
      amount: 450.00,
      dueDate: '2024-01-20',
      semester: 'Spring 2024',
      accountNumber: 'CC-789012',
      status: 'current',
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    },
    {
      id: 'books-1',
      institutionName: 'University Bookstore',
      type: 'books',
      studentName: 'John Doe',
      amount: 285.50,
      dueDate: '2024-01-08',
      semester: 'Spring 2024',
      status: 'overdue',
      color: 'text-orange-600',
      bg: 'bg-orange-100'
    }
  ];

  const activePayments = educationPayments.filter(p => p.status !== 'paid');
  const filteredPayments = activePayments.filter(payment =>
    payment.institutionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    payment.semester.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePayment = (payment: EducationPayment) => {
    // Navigate to payment screen with education payment details
    navigate('/send', {
      state: {
        paymentType: 'education',
        recipient: payment.institutionName,
        amount: payment.amount,
        billDetails: {
          studentName: payment.studentName,
          paymentType: payment.type,
          semester: payment.semester,
          dueDate: payment.dueDate,
          paymentId: payment.id
        },
        description: `${payment.type.charAt(0).toUpperCase() + payment.type.slice(1)} payment for ${payment.institutionName}`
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'tuition': return GraduationCap;
      case 'loan': return DollarSign;
      case 'fees': return School;
      case 'books': return BookOpen;
      default: return GraduationCap;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'tuition': return 'Tuition';
      case 'loan': return 'Student Loan';
      case 'fees': return 'Fees';
      case 'books': return 'Books & Supplies';
      default: return 'Education';
    }
  };

  const totalEducationCosts = activePayments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Education"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search education payments..."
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Active Payments</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {activePayments.length}
                </p>
              </div>
              <GraduationCap className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Due</p>
                <p className="text-2xl font-bold text-green-600">
                  ${totalEducationCosts.toFixed(2)}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Education Payments */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Education Payments
          </h3>
          <div className="space-y-3">
            {filteredPayments.map((payment) => {
              const daysUntilDue = getDaysUntilDue(payment.dueDate);
              const isOverdue = daysUntilDue < 0 || payment.status === 'overdue';
              const isDueSoon = daysUntilDue <= 7 && daysUntilDue >= 0;
              const TypeIcon = getTypeIcon(payment.type);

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
                        <TypeIcon size={24} className={payment.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {payment.institutionName}
                        </h4>
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <User size={14} />
                          <span>{payment.studentName}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          {payment.semester}
                          {payment.accountNumber && ` • Account: ${payment.accountNumber}`}
                          {payment.loanProvider && ` • ${payment.loanProvider}`}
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
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${payment.bg} ${payment.color}`}>
                        {getTypeLabel(payment.type)}
                      </span>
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
                        onClick={() => console.log(`View ${payment.institutionName} details`)}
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

        {/* Student Resources */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Student Resources
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <FileText size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Transcripts
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Calendar size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Academic Calendar
              </span>
            </button>
          </div>
        </div>

        {/* Financial Aid Info */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3 mb-3">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-300">
                Financial Aid Available
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                Check for scholarships and grants
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:text-blue-400 dark:hover:bg-blue-900/30"
          >
            Explore Financial Aid
          </Button>
        </div>

        {/* Add New Payment */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Add a new education payment
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Add new education payment')}
            >
              <span className="flex items-center gap-2">
                Add Payment
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
