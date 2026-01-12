/* src/constants/onboardingData.ts */
import type { OnboardingScreen } from '../types/onboarding.types';

export const onboardingScreens: OnboardingScreen[] = [
  {
    id: 1,
    title: "Welcome to WalletPlus",
    subtitle: "Your Smart Digital Wallet",
    mainText: "Experience the future of digital payments with secure transactions, budget tracking, and seamless money management all in one place.",
    buttonText: "Get Started",
    icon: "💳",
    backgroundColor: "from-blue-600 to-purple-700"
  },
  {
    id: 2,
    title: "Secure & Fast Payments",
    subtitle: "Bank-level Security",
    mainText: "Send and receive money instantly with military-grade encryption. Your financial data is protected with biometric authentication and advanced security protocols.",
    features: [
      "Biometric authentication (Face ID, Touch ID)",
      "End-to-end encryption",
      "Real-time fraud detection",
      "Instant transactions"
    ],
    buttonText: "Continue",
    icon: "🔒",
    backgroundColor: "from-green-600 to-blue-600"
  },
  {
    id: 3,
    title: "Smart Budget Management",
    subtitle: "Track Every Penny",
    mainText: "Get insights into your spending habits with detailed analytics, set savings goals, and receive smart notifications to help you stay on budget.",
    features: [
      "Spending analytics & reports",
      "Savings goals tracking",
      "Smart spending alerts",
      "Monthly budget insights"
    ],
    buttonText: "Learn More",
    icon: "📊",
    backgroundColor: "from-purple-600 to-pink-600"
  },
  {
    id: 4,
    title: "All Your Cards in One Place",
    subtitle: "Digital Wallet Integration",
    mainText: "Connect all your payment methods - credit cards, debit cards, and digital wallets like Apple Pay, Google Pay, and PayPal for seamless transactions.",
    features: [
      "Multiple payment methods",
      "Easy card linking",
      "Global acceptance",
      "Quick payments"
    ],
    buttonText: "Connect Cards",
    icon: "💳",
    backgroundColor: "from-orange-600 to-red-600"
  },
  {
    id: 5,
    title: "Scan & Pay Instantly",
    subtitle: "Quick QR Payments",
    mainText: "Make payments effortlessly by scanning QR codes at stores, restaurants, or send money to friends instantly without typing long account numbers.",
    features: [
      "QR code scanner",
      "Instant payments",
      "Merchant support",
      "Peer-to-peer transfers"
    ],
    buttonText: "Try Scanning",
    icon: "📱",
    backgroundColor: "from-teal-600 to-green-600"
  },
  {
    id: 6,
    title: "Complete Transaction History",
    subtitle: "Never Lose Track",
    mainText: "View detailed transaction history with smart categorization, search functionality, and export options for better financial management.",
    features: [
      "Detailed transaction logs",
      "Smart search & filters",
      "Auto-categorization",
      "Export statements"
    ],
    buttonText: "View History",
    icon: "📋",
    backgroundColor: "from-indigo-600 to-purple-600"
  },
  {
    id: 7,
    title: "Stay Informed",
    subtitle: "Smart Notifications",
    mainText: "Receive real-time notifications for transactions, budget alerts, security updates, and payment reminders to stay on top of your finances.",
    features: [
      "Real-time transaction alerts",
      "Budget limit warnings",
      "Security notifications",
      "Payment reminders"
    ],
    buttonText: "Enable Notifications",
    icon: "🔔",
    backgroundColor: "from-yellow-600 to-orange-600"
  },
  {
    id: 8,
    title: "Ready to Start?",
    subtitle: "Join Thousands of Happy Users",
    mainText: "You're all set! Let's verify your phone number to secure your account and enable all features of WalletPlus.",
    buttonText: "Verify Phone Number",
    icon: "🎉",
    backgroundColor: "from-pink-600 to-purple-600"
  }
];
