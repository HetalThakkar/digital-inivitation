import EnhancedHeader from "@/components/layout/EnhancedHeader";

export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <EnhancedHeader />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
} 