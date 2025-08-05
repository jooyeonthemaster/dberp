import MainLayout from '@/components/Layout/MainLayout';

export default function NotificationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}