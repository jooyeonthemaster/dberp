'use client';

import { Suspense } from 'react';
import MainLayout from '@/components/Layout/MainLayout';
import { Loader2 } from 'lucide-react';

export default function AnalyticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MainLayout>
      <Suspense fallback={
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      }>
        {children}
      </Suspense>
    </MainLayout>
  );
}