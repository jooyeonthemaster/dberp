'use client';

import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import AuthGuard from '@/components/AuthGuard';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50">
        {/* 네비게이션 바 */}
        <Navbar 
          onToggleSidebar={toggleSidebar}
          isSidebarOpen={sidebarOpen}
        />
        
        <div className="flex">
          {/* 사이드바 */}
          <Sidebar 
            isOpen={sidebarOpen}
            onClose={closeSidebar}
          />
          
          {/* 메인 콘텐츠 */}
          <main className="flex-1 lg:ml-64">
            <div className="p-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}