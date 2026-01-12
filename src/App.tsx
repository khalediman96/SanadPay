/* src/App.tsx - Continued */
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components/navigation/ProtectedRoute';
import { MainLayout } from './components/layout/MainLayout';
import { useTheme } from './hooks/useTheme';

// Auth Screens
import { LoginScreen } from './screens/auth/LoginScreen';
import { RegisterScreen } from './screens/auth/RegisterScreen';
import { ForgotPasswordScreen } from './screens/auth/ForgotPasswordScreen';
import { OTPVerificationScreen } from './screens/auth/OTPVerificationScreen';
import { PhoneVerificationScreen } from './screens/auth/PhoneVerificationScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { SplashScreen } from './screens/SplashScreen';

// Main Screens
import { HomeScreen } from './screens/HomeScreen';
import { WalletScreen } from './screens/WalletScreen';
import { SendMoneyScreen } from './screens/SendMoneyScreen';
import { TransactionHistoryScreen } from './screens/TransactionHistoryScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { SecurityScreen } from './screens/SecurityScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ChatScreen } from './screens/ChatScreen';

// Feature Screens
import { AddCardScreen } from './screens/features/AddCardScreen';
import { QRScanScreen } from './screens/features/QRScanScreen';
import { TransactionDetailScreen } from './screens/features/TransactionDetailScreen';
import { ContactsScreen } from './screens/features/ContactsScreen';
import { BudgetSetupScreen } from './screens/features/BudgetSetupScreen';
import { CardDetailsScreen } from './screens/features/CardDetailsScreen';
import { TelecomServiceScreen } from './screens/features/TelecomServiceScreen';
import { MobileTopUpScreen } from './screens/features/MobileTopUpScreen';
import { MonthlyBillScreen } from './screens/features/MonthlyBillScreen';
import { DataBundleScreen } from './screens/features/DataBundleScreen';
import { VoiceBundleScreen } from './screens/features/VoiceBundleScreen';
import { UtilitiesBillsScreen } from './screens/features/UtilitiesBillsScreen';
import { InternetBillsScreen } from './screens/features/InternetBillsScreen';
import { InsuranceBillsScreen } from './screens/features/InsuranceBillsScreen';
import { RentMortgageBillsScreen } from './screens/features/RentMortgageBillsScreen';
import { EducationBillsScreen } from './screens/features/EducationBillsScreen';
import { CreditCardBillsScreen } from './screens/features/CreditCardBillsScreen';
import { ElectricityBillsScreen } from './screens/features/ElectricityBillsScreen';
import { GovernmentBillsScreen } from './screens/features/GovernmentBillsScreen';
import { OnlineShoppingBillsScreen } from './screens/features/OnlineShoppingBillsScreen';
import { TransportationBillsScreen } from './screens/features/TransportationBillsScreen';
import { DonationsBillsScreen } from './screens/features/DonationsBillsScreen';
import { FuelGasStationsBillsScreen } from './screens/features/FuelGasStationsBillsScreen';
import { ReceiveMoneyScreen } from './screens/ReceiveMoneyScreen';
import { HelpScreen } from './screens/HelpScreen';
import { RewardsScreen } from './screens/RewardsScreen';
import { PayBillsScreen } from './screens/PayBillsScreen';

// Auth Feature Screens
import { BiometricSetupScreen } from './screens/auth/BiometricSetupScreen';
import { PinSetupScreen } from './screens/auth/PinSetupScreen';

function App() {
 const { isDarkMode } = useTheme();

 useEffect(() => {
   if (isDarkMode) {
     document.documentElement.classList.add('dark');
   } else {
     document.documentElement.classList.remove('dark');
   }
 }, [isDarkMode]);

 return (
   <Router>
     <div className="max-w-md mx-auto min-h-screen bg-gray-50 dark:bg-gray-900">
       <Routes>
         {/* Splash Screen */}
         <Route path="/splash" element={<SplashScreen />} />
         
         {/* Onboarding */}
         <Route path="/onboarding" element={<OnboardingScreen />} />
         
         {/* Phone Verification */}
         <Route path="/phone-verification" element={<PhoneVerificationScreen />} />
         
         {/* OTP Verification */}
         <Route path="/otp-verification" element={<OTPVerificationScreen />} />
         
         {/* Auth Setup Routes */}
         <Route path="/pin-setup" element={<PinSetupScreen />} />
         <Route path="/biometric-setup" element={<BiometricSetupScreen />} />
         
         {/* Public Routes */}
         <Route path="/login" element={<LoginScreen />} />
         <Route path="/register" element={<RegisterScreen />} />
         <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
         
         {/* Protected Routes */}
         <Route path="/" element={
           <ProtectedRoute>
             <MainLayout />
           </ProtectedRoute>
         }>
           <Route index element={<HomeScreen />} />
           <Route path="wallet" element={<WalletScreen />} />
           <Route path="send" element={<SendMoneyScreen />} />
           <Route path="history" element={<TransactionHistoryScreen />} />
           <Route path="analytics" element={<AnalyticsScreen />} />
           <Route path="settings" element={<SettingsScreen />} />
           <Route path="security" element={<SecurityScreen />} />
           <Route path="notifications" element={<NotificationsScreen />} />
           <Route path="chat" element={<ChatScreen />} />
           <Route path="receive" element={<ReceiveMoneyScreen />} />
           <Route path="pay-bills" element={<PayBillsScreen />} />
           <Route path="help" element={<HelpScreen />} />
           <Route path="rewards" element={<RewardsScreen />} />
           
           {/* Feature Routes */}
           <Route path="add-card" element={<AddCardScreen />} />
           <Route path="scan-qr" element={<QRScanScreen />} />
           <Route path="contacts" element={<ContactsScreen />} />
           <Route path="budget" element={<BudgetSetupScreen />} />
           <Route path="card-details/:id" element={<CardDetailsScreen />} />
           <Route path="transaction/:id" element={<TransactionDetailScreen />} />
           
           {/* Telecom Routes */}
           <Route path="pay-bills/telecom/:provider" element={<TelecomServiceScreen />} />
           <Route path="pay-bills/telecom/:provider/topup" element={<MobileTopUpScreen />} />
           <Route path="pay-bills/telecom/:provider/monthly-bill" element={<MonthlyBillScreen />} />
           <Route path="pay-bills/telecom/:provider/data-bundle" element={<DataBundleScreen />} />
           <Route path="pay-bills/telecom/:provider/voice-bundle" element={<VoiceBundleScreen />} />
           
           {/* Bill Category Routes */}
           <Route path="pay-bills/utilities" element={<UtilitiesBillsScreen />} />
           <Route path="pay-bills/electricity" element={<ElectricityBillsScreen />} />
           <Route path="pay-bills/internet" element={<InternetBillsScreen />} />
           <Route path="pay-bills/insurance" element={<InsuranceBillsScreen />} />
           <Route path="pay-bills/rent-mortgage" element={<RentMortgageBillsScreen />} />
           <Route path="pay-bills/education" element={<EducationBillsScreen />} />
           <Route path="pay-bills/credit-cards" element={<CreditCardBillsScreen />} />
           <Route path="pay-bills/government" element={<GovernmentBillsScreen />} />
           <Route path="pay-bills/online-shopping" element={<OnlineShoppingBillsScreen />} />
           <Route path="pay-bills/transportation" element={<TransportationBillsScreen />} />
           <Route path="pay-bills/donations" element={<DonationsBillsScreen />} />
           <Route path="pay-bills/fuel" element={<FuelGasStationsBillsScreen />} />
         </Route>
         
         {/* Catch all route */}
         <Route path="*" element={<Navigate to="/splash" replace />} />
       </Routes>
     </div>
   </Router>
 );
}

export default App;