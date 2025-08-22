export default function Loading() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Skeleton */}
      <div className="bg-white">
        <div className="max-w-8xl mx-auto px-4 py-5">
          <div className="flex flex-col gap-4">
            <div>
              <div className="h-8 w-64 bg-gray-200 rounded animate-pulse mb-2"></div>
              <div className="h-5 w-96 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="flex justify-between">
              <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-8 w-40 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="max-w-8xl mx-auto px-4 py-5">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Filters Sidebar Skeleton */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <div className="h-6 w-20 bg-gray-200 rounded animate-pulse mb-6"></div>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="mb-6">
                  <div className="h-5 w-24 bg-gray-200 rounded animate-pulse mb-3"></div>
                  <div className="space-y-2">
                    {[1, 2, 3].map((j) => (
                      <div key={j} className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Grid Skeleton */}
          <main className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-white rounded-md overflow-hidden border border-gray-200">
                  <div className="aspect-[3/4] bg-gray-200 animate-pulse"></div>
                  <div className="p-3">
                    <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}