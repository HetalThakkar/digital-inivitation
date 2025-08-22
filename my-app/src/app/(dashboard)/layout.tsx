import EnhancedHeader from '@/components/layout/EnhancedHeader';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <EnhancedHeader />
      <main className="flex-1 bg-gray-50">
        <div className="flex">
          <div className="flex-grow p-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}