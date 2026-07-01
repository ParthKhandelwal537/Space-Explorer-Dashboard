/**
 * Professional skeleton grid that matches the Mars Rover gallery card layout.
 * Shows 6 skeleton cards with staggered shimmer animations.
 */
export default function GallerySkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div 
          key={i} 
          className="photo-card overflow-hidden"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          {/* Image placeholder */}
          <div className="skeleton w-full aspect-[4/3]" />
          
          {/* Content placeholder */}
          <div className="p-4 space-y-3">
            <div className="skeleton h-4 w-3/4 rounded" />
            <div className="flex gap-2">
              <div className="skeleton h-6 w-16 rounded-full" />
              <div className="skeleton h-6 w-20 rounded-full" />
            </div>
            <div className="skeleton h-3 w-1/2 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
