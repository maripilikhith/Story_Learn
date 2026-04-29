import { memo } from 'react';

// Full-page loading skeleton shown during lazy-page Suspense
const PageSkeleton = memo(function PageSkeleton() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
      {/* Navbar skeleton */}
      <div className="h-16 bg-[#0a0a0a] border-b border-white/5 flex items-center px-8 gap-8">
        <div className="skeleton h-5 w-28 rounded" />
        <div className="flex gap-6 ml-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-4 w-16 rounded" />
          ))}
        </div>
      </div>
      {/* Hero skeleton */}
      <div className="skeleton w-full" style={{ height: '70vh' }} />
      {/* Row skeletons */}
      <div className="px-8 py-8 space-y-8">
        {[1, 2].map((row) => (
          <div key={row}>
            <div className="skeleton h-4 w-40 rounded mb-4" />
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5].map((c) => (
                <div key={c} className="skeleton rounded-lg flex-shrink-0" style={{ width: 180, height: 110 }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default PageSkeleton;
