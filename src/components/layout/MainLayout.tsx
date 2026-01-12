/* src/components/layout/MainLayout.tsx */
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { BottomNavigation } from '../navigation/BottomNavigation';
import { Sidebar } from '../navigation/Sidebar';

export const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main className="pb-20">
        <Outlet />
      </main>
      
      <BottomNavigation />
    </div>
  );
};