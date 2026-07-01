import { useState, useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VirtuosoGrid } from 'react-virtuoso';
import { ErrorBoundary } from 'react-error-boundary';
import { useMarsRovers } from '../hooks/useMarsRovers';
import RoverPhotoCard from '../components/RoverPhotoCard';
import GallerySkeletonGrid from '../components/GallerySkeletonGrid';
import ErrorCard from '../components/ErrorCard';

const ROVERS = ['Curiosity', 'Opportunity', 'Spirit', 'Perseverance'];
const CAMERAS = [
  { id: 'all', name: 'All Cameras' },
  { id: 'FHAZ', name: 'Front Hazard' },
  { id: 'RHAZ', name: 'Rear Hazard' },
  { id: 'MAST', name: 'Mast Camera' },
  { id: 'CHEMCAM', name: 'ChemCam' },
  { id: 'MAHLI', name: 'Hand Lens' },
  { id: 'MARDI', name: 'Descent Imager' },
  { id: 'NAVCAM', name: 'Navigation' },
  { id: 'PANCAM', name: 'Panoramic' },
  { id: 'MINITES', name: 'Mini-TES' },
];

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="py-12">
      <ErrorCard message={error.message} onRetry={resetErrorBoundary} />
    </div>
  );
}

/**
 * Responsive grid container for VirtuosoGrid.
 * Uses CSS grid for responsive columns instead of manual calculation.
 */
const GridContainer = ({ children, ...props }) => (
  <div
    {...props}
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0"
  >
    {children}
  </div>
);

/**
 * Individual item wrapper for VirtuosoGrid.
 */
const ItemContainer = ({ children, ...props }) => (
  <div {...props}>
    {children}
  </div>
);

export default function MarsRoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // ── Read all filter state from URL ──────────────
  const rover = searchParams.get('rover') || 'curiosity';
  const camera = searchParams.get('camera') || 'all';
  const sol = searchParams.get('sol') || '1000';
  const earthDate = searchParams.get('earth_date') || '';

  const [page, setPage] = useState(1);
  const { photos, loading, error, hasMore, refetch } = useMarsRovers(rover, camera, page, sol, earthDate);
  const virtuosoRef = useRef(null);

  // ── Filter change handlers (sync to URL) ─────────
  const updateFilters = useCallback((updates) => {
    const newParams = {
      rover: searchParams.get('rover') || 'curiosity',
      camera: searchParams.get('camera') || 'all',
      sol: searchParams.get('sol') || '1000',
      ...(searchParams.get('earth_date') ? { earth_date: searchParams.get('earth_date') } : {}),
      ...updates,
    };
    // Remove empty values
    Object.keys(newParams).forEach(key => {
      if (!newParams[key] || newParams[key] === '') delete newParams[key];
    });
    setSearchParams(newParams);
    setPage(1);
  }, [searchParams, setSearchParams]);

  const handleRoverChange = (e) => updateFilters({ rover: e.target.value.toLowerCase() });
  const handleCameraChange = (e) => updateFilters({ camera: e.target.value });
  const handleSolChange = (e) => {
    const val = e.target.value;
    if (val) {
      updateFilters({ sol: val, earth_date: '' });
    }
  };
  const handleEarthDateChange = (e) => {
    const val = e.target.value;
    if (val) {
      updateFilters({ earth_date: val, sol: '' });
    } else {
      updateFilters({ earth_date: '' });
    }
  };

  // ── Infinite scroll: load next page ─────────
  const handleEndReached = useCallback(() => {
    if (!loading && hasMore) {
      setPage(p => p + 1);
    }
  }, [loading, hasMore]);

  // ── Scroll to top on filter change ─────────
  useEffect(() => {
    if (page === 1 && virtuosoRef.current) {
      virtuosoRef.current.scrollToIndex?.({ index: 0 });
    }
  }, [page, rover, camera, sol, earthDate]);

  // Stats display
  const photoCount = photos.length;

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 pb-16 pt-8">

      {/* ── Dashboard Header ───────────────────────── */}
      <div className="glass-card p-6 sm:p-8 mb-6 animate-fade-up">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-2">
              Mars Rover Gallery
            </h1>
            <p className="text-gray-500 dark:text-white/50 text-sm flex items-center gap-2">
              Explore the red planet through the eyes of NASA's rovers
              {photoCount > 0 && (
                <span className="badge bg-cosmos-500/15 border-cosmos-500/25 text-cosmos-300">
                  {photoCount} photos
                </span>
              )}
            </p>
          </div>
        </div>

        {/* ── Filter Controls ───────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {/* Rover Filter */}
          <div>
            <label className="text-gray-500 dark:text-white/40 text-xs font-medium uppercase tracking-wider mb-1.5 block">
              Rover
            </label>
            <div className="relative">
              <select value={rover.toLowerCase()} onChange={handleRoverChange} className="filter-select">
                {ROVERS.map(r => (
                  <option key={r} value={r.toLowerCase()}>{r}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 dark:text-white/40 text-xs">▼</div>
            </div>
          </div>

          {/* Camera Filter */}
          <div>
            <label className="text-gray-500 dark:text-white/40 text-xs font-medium uppercase tracking-wider mb-1.5 block">
              Camera
            </label>
            <div className="relative">
              <select value={camera} onChange={handleCameraChange} className="filter-select">
                {CAMERAS.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 dark:text-white/40 text-xs">▼</div>
            </div>
          </div>

          {/* Sol Filter */}
          <div>
            <label className="text-gray-500 dark:text-white/40 text-xs font-medium uppercase tracking-wider mb-1.5 block">
              Sol (Mars Day)
            </label>
            <input
              type="number"
              min="0"
              max="4000"
              value={earthDate ? '' : sol}
              onChange={handleSolChange}
              placeholder="e.g. 1000"
              disabled={!!earthDate}
              className={`filter-select ${earthDate ? 'opacity-40 cursor-not-allowed' : ''}`}
            />
          </div>

          {/* Earth Date Filter */}
          <div>
            <label className="text-gray-500 dark:text-white/40 text-xs font-medium uppercase tracking-wider mb-1.5 block">
              Earth Date
            </label>
            <input
              type="date"
              value={earthDate}
              onChange={handleEarthDateChange}
              max={new Date().toISOString().split('T')[0]}
              className="filter-select"
              style={{ colorScheme: 'dark' }}
            />
          </div>
        </div>

        {/* Active filters display */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200/50 dark:border-white/5">
          <span className="text-gray-400 dark:text-white/30 text-xs">Active:</span>
          <span className="badge bg-cosmos-500/15 border-cosmos-500/25 text-cosmos-300 text-[10px]">
            🔭 {rover.charAt(0).toUpperCase() + rover.slice(1)}
          </span>
          {camera !== 'all' && (
            <span className="badge bg-nebula-500/15 border-nebula-500/25 text-nebula-300 text-[10px]">
              📷 {camera}
            </span>
          )}
          {earthDate ? (
            <span className="badge bg-stardust-500/15 border-stardust-500/25 text-stardust-300 text-[10px]">
              📅 {earthDate}
            </span>
          ) : (
            <span className="badge bg-stardust-500/15 border-stardust-500/25 text-stardust-300 text-[10px]">
              ☀️ Sol {sol}
            </span>
          )}
        </div>
      </div>

      {/* ── Virtualized Gallery ───────────────────────── */}
      <ErrorBoundary FallbackComponent={ErrorFallback} onReset={refetch} resetKeys={[rover, camera, sol, earthDate]}>
        {error && !loading ? (
          <ErrorCard message={error} onRetry={refetch} />
        ) : photos.length === 0 && loading ? (
          <GallerySkeletonGrid />
        ) : photos.length === 0 && !loading ? (
          <div className="glass-card p-12 text-center animate-fade-up">
            <div className="text-5xl mb-4">🔭</div>
            <h3 className="font-display text-xl font-semibold text-gray-800 dark:text-white/80 mb-2">No photos found</h3>
            <p className="text-gray-500 dark:text-white/40 text-sm max-w-md mx-auto">
              No photos found for this combination of rover, camera, and date. Try adjusting your filters above.
            </p>
          </div>
        ) : (
          <div 
            className="rounded-2xl overflow-hidden border border-white/5 dark:border-white/5 bg-black/10 dark:bg-black/10"
            style={{ height: 'calc(100vh - 100px)', minHeight: '500px' }}
          >
            <VirtuosoGrid
              ref={virtuosoRef}
              totalCount={photos.length}
              overscan={200}
              endReached={handleEndReached}
              components={{
                List: GridContainer,
                Item: ItemContainer,
                Footer: () => (
                  loading ? (
                    <div className="col-span-full flex justify-center py-8">
                      <div className="flex items-center gap-3 text-gray-500 dark:text-white/40 text-sm">
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Loading more photos...
                      </div>
                    </div>
                  ) : !hasMore ? (
                    <div className="col-span-full text-center py-8 text-gray-400 dark:text-white/30 text-sm">
                      ✨ You've reached the end — {photos.length} photos loaded
                    </div>
                  ) : null
                ),
              }}
              itemContent={(index) => {
                const photo = photos[index];
                if (!photo) return null;
                return <RoverPhotoCard photo={photo} />;
              }}
              className="hide-scrollbar"
            />
          </div>
        )}
      </ErrorBoundary>

    </div>
  );
}
