import MainLayout from '@/components/Layout/MainLayout';

export default function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}