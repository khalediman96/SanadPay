/* Online Shopping Bills Screen - src/screens/features/OnlineShoppingBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  CreditCard, 
  Package,
  Star,
  Clock,
  ArrowRight,
  Search,
  AlertTriangle,
  Truck,
  RefreshCw,
  Eye
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface OnlineOrder {
  id: string;
  storeName: string;
  orderNumber: string;
  items: string[];
  totalAmount: number;
  paymentMethod: string;
  orderDate: string;
  dueDate?: string;
  status: 'pending_payment' | 'paid' | 'shipped' | 'delivered' | 'cancelled' | 'installment';
  installmentPlan?: {
    totalInstallments: number;
    currentInstallment: number;
    monthlyAmount: number;
    nextDueDate: string;
  };
  storeImage?: string;
  color: string;
  bg: string;
}

export const OnlineShoppingBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const onlineOrders: OnlineOrder[] = [
    {
      id: 'order-1',
      storeName: 'Amazon',
      orderNumber: 'AMZ-123456789',
      items: ['Wireless Headphones', 'Phone Case', 'USB Cable'],
      totalAmount: 149.99,
      paymentMethod: 'Credit Card',
      orderDate: '2024-01-05',
      status: 'pending_payment',
      dueDate: '2024-01-15',
      color: 'text-orange-600',
      bg: 'bg-orange-100'
    },
    {
      id: 'order-2',
      storeName: 'eBay',
      orderNumber: 'EB-987654321',
      items: ['Vintage Watch', 'Leather Wallet'],
      totalAmount: 275.50,
      paymentMethod: 'PayPal',
      orderDate: '2024-01-10',
      status: 'installment',
      installmentPlan: {
        totalInstallments: 3,
        currentInstallment: 1,
        monthlyAmount: 91.83,
        nextDueDate: '2024-01-15'
      },
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      id: 'order-3',
      storeName: 'Best Buy',
      orderNumber: 'BB-456789123',
      items: ['Gaming Mouse', 'Keyboard', 'Monitor Stand'],
      totalAmount: 89.97,
      paymentMethod: 'Debit Card',
      orderDate: '2024-01-08',
      status: 'shipped',
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    },
    {
      id: 'order-4',
      storeName: 'Target',
      orderNumber: 'TGT-789123456',
      items: ['Home Decor Set', 'Kitchen Utensils'],
      totalAmount: 67.45,
      paymentMethod: 'Credit Card',
      orderDate: '2024-01-12',
      status: 'delivered',
      color: 'text-red-600',
      bg: 'bg-red-100'
    },
    {
      id: 'order-5',
      storeName: 'Etsy',
      orderNumber: 'ET-321654987',
      items: ['Handmade Jewelry', 'Custom Art Print'],
      totalAmount: 156.00,
      paymentMethod: 'Credit Card',
      orderDate: '2024-01-01',
      status: 'pending_payment',
      dueDate: '2024-01-20',
      color: 'text-green-600',
      bg: 'bg-green-100'
    }
  ];

  const filteredOrders = onlineOrders.filter(order => {
    const matchesSearch = order.storeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.items.some(item => item.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = filterStatus === 'all' || order.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const handlePayOrder = (order: OnlineOrder) => {
    console.log(`Paying for order ${order.orderNumber}`);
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

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending_payment': return { label: 'Payment Due', color: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: CreditCard };
      case 'paid': return { label: 'Paid', color: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400', icon: Clock };
      case 'shipped': return { label: 'Shipped', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', icon: Truck };
      case 'delivered': return { label: 'Delivered', color: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400', icon: Package };
      case 'cancelled': return { label: 'Cancelled', color: 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400', icon: RefreshCw };
      case 'installment': return { label: 'Installment Plan', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400', icon: CreditCard };
      default: return { label: 'Unknown', color: 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400', icon: Package };
    }
  };

  const pendingPayments = onlineOrders.filter(order => order.status === 'pending_payment' || order.status === 'installment');
  const totalPendingAmount = pendingPayments.reduce((sum, order) => {
    if (order.status === 'installment' && order.installmentPlan) {
      return sum + order.installmentPlan.monthlyAmount;
    }
    return sum + order.totalAmount;
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Online Shopping"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search orders and stores..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Orders' },
            { id: 'pending_payment', label: 'Payment Due' },
            { id: 'installment', label: 'Installments' },
            { id: 'shipped', label: 'Shipped' },
            { id: 'delivered', label: 'Delivered' }
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setFilterStatus(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === filter.id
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
                <p className="text-sm text-gray-600 dark:text-gray-400">Pending Payments</p>
                <p className="text-2xl font-bold text-red-600">
                  ${totalPendingAmount.toFixed(2)}
                </p>
              </div>
              <CreditCard className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Orders</p>
                <p className="text-2xl font-bold text-blue-600">
                  {onlineOrders.length}
                </p>
              </div>
              <ShoppingBag className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Orders
          </h3>
          <div className="space-y-3">
            {filteredOrders.map((order) => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;
              const needsPayment = order.status === 'pending_payment' || order.status === 'installment';
              const daysUntilDue = order.dueDate ? getDaysUntilDue(order.dueDate) : null;
              const isOverdue = daysUntilDue !== null && daysUntilDue < 0;
              const isDueSoon = daysUntilDue !== null && daysUntilDue <= 3 && daysUntilDue >= 0;

              return (
                <div
                  key={order.id}
                  className={`bg-white dark:bg-gray-800 p-4 rounded-xl ${
                    needsPayment ? `border-l-4 ${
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
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${order.bg}`}>
                        <ShoppingBag size={24} className={order.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {order.storeName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Order #{order.orderNumber}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Ordered {formatDate(order.orderDate)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {needsPayment && (isOverdue || isDueSoon) && (
                        <AlertTriangle 
                          size={20} 
                          className={isOverdue ? 'text-red-500' : 'text-yellow-500'} 
                        />
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${statusInfo.color}`}>
                        <StatusIcon size={12} />
                        {statusInfo.label}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg mb-3">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Items:</p>
                    <div className="flex flex-wrap gap-1">
                      {order.items.map((item, index) => (
                        <span
                          key={index}
                          className="inline-block px-2 py-1 bg-white dark:bg-gray-700 text-xs text-gray-700 dark:text-gray-300 rounded"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Installment Info */}
                  {order.status === 'installment' && order.installmentPlan && (
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg mb-3">
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-purple-600 dark:text-purple-400">Monthly Payment</p>
                          <p className="font-semibold text-gray-900 dark:text-white">${order.installmentPlan.monthlyAmount.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-purple-600 dark:text-purple-400">Progress</p>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {order.installmentPlan.currentInstallment}/{order.installmentPlan.totalInstallments}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {order.status === 'installment' && order.installmentPlan
                          ? `$${order.installmentPlan.monthlyAmount.toFixed(2)}`
                          : `$${order.totalAmount.toFixed(2)}`
                        }
                        {order.status === 'installment' && order.installmentPlan && (
                          <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
                            / month
                          </span>
                        )}
                      </p>
                      {needsPayment && order.dueDate && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <Clock size={14} />
                          <span>
                            Due {formatDate(order.dueDate)}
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
                        Paid via {order.paymentMethod}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => console.log(`View order ${order.orderNumber} details`)}
                      >
                        <Eye size={16} />
                      </Button>
                      {needsPayment && (
                        <Button
                          variant={isOverdue ? 'danger' : 'primary'}
                          size="sm"
                          onClick={() => handlePayOrder(order)}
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

        {/* Shopping Tools */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Shopping Tools
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Star size={20} className="text-yellow-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Wishlist
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <RefreshCw size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Returns
              </span>
            </button>
          </div>
        </div>

        {/* Add Shopping Account */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Connect a new shopping account
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Connect shopping account')}
            >
              <span className="flex items-center gap-2">
                Connect Store
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
