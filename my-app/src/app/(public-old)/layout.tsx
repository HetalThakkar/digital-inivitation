import { Toaster } from 'react-hot-toast'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Toaster        
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
/>
      <main className="flex-grow">
        {children}
      </main>
    </div>
  )
}