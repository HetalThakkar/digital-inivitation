export default function DesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* No header for design pages - editor has its own header */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
} 