/**
 * Skeleton loader shown while the APOD data is being fetched.
 */
export default function SkeletonLoader() {
  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-up">
      {/* Header skeleton */}
      <div className="glass-card p-8 mb-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex-1 space-y-3">
            <div className="skeleton h-4 w-24 rounded-full" />
            <div className="skeleton h-8 w-3/4 rounded-lg" />
            <div className="skeleton h-4 w-40 rounded-full" />
          </div>
          <div className="skeleton h-10 w-28 rounded-xl" />
        </div>
        {/* Image skeleton */}
        <div className="skeleton w-full rounded-2xl" style={{ aspectRatio: '16/9' }} />
      </div>

      {/* Explanation skeleton */}
      <div className="glass-card p-8">
        <div className="skeleton h-5 w-36 rounded-lg mb-4" />
        <div className="space-y-3">
          {[100, 90, 95, 85, 80, 70].map((w, i) => (
            <div key={i} className="skeleton h-4 rounded" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
