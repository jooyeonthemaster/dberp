import MainLayout from '@/components/Layout/MainLayout';

export default function ScheduleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}