import MainLayout from '@/components/Layout/MainLayout';

export default function SalesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainLayout>{children}</MainLayout>;
}