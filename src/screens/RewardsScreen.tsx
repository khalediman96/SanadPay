/* src/screens/RewardsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Gift, 
  Star, 
  TrendingUp, 
  ExternalLink,
  Clock,
  Award,
  Zap,
  Crown
} from 'lucide-react';
import { Header } from '../components/common/Header';
import { Button } from '../components/common/Button';

interface Reward {
  id: string;
  title: string;
  description: string;
  points: number;
  type: 'cashback' | 'discount' | 'bonus' | 'referral';
  category: string;
  expiryDate?: Date;
  isAvailable: boolean;
  icon: string;
}

interface UserReward {
  id: string;
  title: string;
  earnedDate: Date;
  value: number;
  status: 'earned' | 'redeemed' | 'expired';
}

export const RewardsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'available' | 'earned'>('available');
  
  // Mock data
  const userPoints = 2450;
  const nextTierPoints = 5000;
  const currentTier = 'Gold';
  
  const availableRewards: Reward[] = [
    {
      id: '1',
      title: '5% Cashback on Groceries',
      description: 'Get 5% cashback on all grocery purchases this month',
      points: 500,
      type: 'cashback',
      category: 'Groceries',
      expiryDate: new Date(2025, 8, 31),
      isAvailable: true,
      icon: '🛒'
    },
    {
      id: '2',
      title: 'Free Coffee Reward',
      description: 'Redeem for a free coffee at participating cafes',
      points: 200,
      type: 'discount',
      category: 'Food & Drink',
      isAvailable: true,
      icon: '☕'
    },
    {
      id: '3',
      title: 'Friend Referral Bonus',
      description: 'Earn $25 for each friend you refer who signs up',
      points: 1000,
      type: 'referral',
      category: 'Referral',
      isAvailable: true,
      icon: '👥'
    },
    {
      id: '4',
      title: '10% Off Online Shopping',
      description: 'Get 10% discount on selected online retailers',
      points: 800,
      type: 'discount',
      category: 'Shopping',
      expiryDate: new Date(2025, 9, 15),
      isAvailable: false,
      icon: '🛍️'
    }
  ];

  const earnedRewards: UserReward[] = [
    {
      id: '1',
      title: '2% Cashback Earned',
      earnedDate: new Date(2025, 7, 1),
      value: 15.50,
      status: 'earned'
    },
    {
      id: '2',
      title: 'Welcome Bonus',
      earnedDate: new Date(2025, 6, 15),
      value: 50.00,
      status: 'redeemed'
    },
    {
      id: '3',
      title: 'Transaction Milestone',
      earnedDate: new Date(2025, 6, 28),
      value: 25.00,
      status: 'earned'
    }
  ];

  const getRewardTypeIcon = (type: string) => {
    switch (type) {
      case 'cashback': return <TrendingUp size={20} className="text-green-600" />;
      case 'discount': return <Star size={20} className="text-yellow-600" />;
      case 'bonus': return <Gift size={20} className="text-purple-600" />;
      case 'referral': return <Award size={20} className="text-blue-600" />;
      default: return <Gift size={20} className="text-gray-600" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'earned': return <Zap size={16} className="text-green-500" />;
      case 'redeemed': return <Award size={16} className="text-blue-500" />;
      case 'expired': return <Clock size={16} className="text-red-500" />;
      default: return <Star size={16} className="text-gray-500" />;
    }
  };

  const progressPercentage = (userPoints / nextTierPoints) * 100;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Rewards"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Points Summary Card */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">{userPoints.toLocaleString()}</h2>
              <p className="text-purple-100">Available Points</p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Crown size={24} />
            </div>
          </div>
          
          {/* Tier Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-purple-100">{currentTier} Member</span>
              <span className="text-purple-100">{nextTierPoints - userPoints} points to Platinum</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-white rounded-full h-2 transition-all duration-300" 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-white dark:bg-gray-800 rounded-2xl p-1 shadow-sm">
          <button
            onClick={() => setActiveTab('available')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'available'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Available Rewards
          </button>
          <button
            onClick={() => setActiveTab('earned')}
            className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'earned'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            My Rewards
          </button>
        </div>

        {/* Rewards Content */}
        {activeTab === 'available' ? (
          <div className="space-y-4">
            {availableRewards.map((reward) => (
              <div 
                key={reward.id}
                className={`bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm ${
                  reward.isAvailable 
                    ? 'hover:shadow-md transition-shadow cursor-pointer' 
                    : 'opacity-60'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{reward.icon}</div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {reward.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {reward.description}
                        </p>
                      </div>
                      {getRewardTypeIcon(reward.type)}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                          {reward.points} points
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {reward.category}
                        </span>
                        {reward.expiryDate && (
                          <span className="text-xs text-orange-600 dark:text-orange-400">
                            Expires {reward.expiryDate.toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      
                      <Button 
                        size="sm" 
                        disabled={!reward.isAvailable || userPoints < reward.points}
                        className="ml-2"
                      >
                        {userPoints >= reward.points ? 'Redeem' : 'Need More Points'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {earnedRewards.map((reward) => (
              <div 
                key={reward.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(reward.status)}
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {reward.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {reward.earnedDate.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      ${reward.value.toFixed(2)}
                    </p>
                    <p className={`text-xs capitalize ${
                      reward.status === 'earned' ? 'text-green-600' :
                      reward.status === 'redeemed' ? 'text-blue-600' :
                      'text-red-600'
                    }`}>
                      {reward.status}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Ways to Earn More */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Ways to Earn More Points
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="flex items-center space-x-3">
                <TrendingUp className="text-green-600" size={20} />
                <span className="text-gray-900 dark:text-white">Make transactions</span>
              </div>
              <span className="text-sm text-green-600 font-medium">+1 point per $1</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="flex items-center space-x-3">
                <Award className="text-blue-600" size={20} />
                <span className="text-gray-900 dark:text-white">Refer friends</span>
              </div>
              <span className="text-sm text-blue-600 font-medium">+1000 points</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="flex items-center space-x-3">
                <Star className="text-yellow-600" size={20} />
                <span className="text-gray-900 dark:text-white">Complete profile</span>
              </div>
              <span className="text-sm text-yellow-600 font-medium">+500 points</span>
            </div>
          </div>
        </div>

        {/* Refer Friends CTA */}
        <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">Invite Friends</h3>
              <p className="text-green-100">
                Earn 1000 points for each friend who joins
              </p>
            </div>
            <Button 
              variant="outline" 
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={() => {/* Handle share functionality */}}
            >
              <ExternalLink size={16} className="mr-2" />
              Share
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
