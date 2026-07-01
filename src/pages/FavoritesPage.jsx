import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useFavorites } from '../context/FavoritesContext';
import Lightbox from '../components/Lightbox';

/**
 * Sortable favorite card — can be reordered via drag-and-drop.
 */
function SortableFavCard({ photo }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const { removeFavorite } = useFavorites();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: photo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.7 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="p-2" {...attributes}>
      <div className={`photo-card h-full flex flex-col group ${isDragging ? 'ring-2 ring-cosmos-400/50 rotate-1 shadow-cosmos' : ''}`}>
        {/* Image area (draggable) */}
        <div 
          className="relative aspect-[4/3] overflow-hidden cursor-grab active:cursor-grabbing"
          {...listeners}
        >
          {!imgLoaded && <div className="skeleton absolute inset-0" />}
          <img
            src={photo.img_src}
            alt={`Mars by ${photo.rover?.name || 'Rover'}`}
            className={`w-full h-full object-cover transition-all duration-500
                        group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImgLoaded(true)}
            loading="lazy"
            draggable={false}
          />

          {/* Hover overlay */}
          {imgLoaded && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300
                            flex items-end justify-between p-3">
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxOpen(true); }}
                className="text-white text-xs font-medium bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg 
                           border border-white/10 hover:bg-white/20 transition-all duration-200 flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 15.803a7.5 7.5 0 0 0 10.607 0Z" />
                </svg>
                Expand
              </button>
            </div>
          )}

          {/* Drag handle badge */}
          <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="text-[10px] font-medium bg-black/50 backdrop-blur-sm text-white/70 px-2 py-0.5 rounded-md border border-white/10">
              ⠿ Drag to reorder
            </span>
          </div>

          {/* Remove button */}
          <button
            onClick={(e) => { e.stopPropagation(); removeFavorite(photo.id); }}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-500/80 hover:bg-red-600 
                       flex items-center justify-center text-white transition-all duration-200
                       opacity-0 group-hover:opacity-100 shadow-lg"
            aria-label="Remove from favorites"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Metadata */}
        <div className="p-3.5 border-t border-gray-100 dark:border-white/5">
          <h3 className="font-display font-semibold text-sm text-gray-900 dark:text-white/90 truncate mb-2">
            {photo.camera?.full_name || photo.camera?.name || 'Unknown Camera'}
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="badge bg-stardust-500/15 border-stardust-500/25 text-stardust-300 text-[10px]">
              Sol {photo.sol}
            </span>
            <span className="badge bg-nebula-500/15 border-nebula-500/25 text-nebula-300 text-[10px]">
              {photo.earth_date}
            </span>
            <span className="badge bg-cosmos-500/15 border-cosmos-500/25 text-cosmos-300 text-[10px]">
              {photo.rover?.name || 'Rover'}
            </span>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          src={photo.img_src}
          alt={`Mars by ${photo.rover?.name || 'Rover'}`}
          photo={photo}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}

/**
 * Favorites page — displays saved photos in a sortable grid.
 */
export default function FavoritesPage() {
  const { favorites, reorderFavorites, count } = useFavorites();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = favorites.findIndex(f => f.id === active.id);
      const newIndex = favorites.findIndex(f => f.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        reorderFavorites(oldIndex, newIndex);
      }
    }
  };

  return (
    <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 pb-16 pt-8">

      {/* ── Header ───────────────────────── */}
      <div className="glass-card p-6 sm:p-8 mb-6 animate-fade-up">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-2">
              My Favorites
            </h1>
            <p className="text-gray-500 dark:text-white/50 text-sm">
              {count > 0 
                ? `${count} saved photo${count !== 1 ? 's' : ''} — drag to reorder`
                : 'Your saved Mars rover photos will appear here'
              }
            </p>
          </div>
          {count > 0 && (
            <span className="badge bg-red-500/15 border-red-500/25 text-red-300 text-sm">
              ❤️ {count}
            </span>
          )}
        </div>
      </div>

      {/* ── Content ───────────────────────── */}
      {count === 0 ? (
        <div className="glass-card p-16 text-center animate-fade-up">
          <div className="text-6xl mb-6">💫</div>
          <h3 className="font-display text-2xl font-semibold text-gray-800 dark:text-white/80 mb-3">
            No favorites yet
          </h3>
          <p className="text-gray-500 dark:text-white/40 text-sm max-w-md mx-auto mb-6">
            Head to the Mars Rover Gallery and drag photos onto the "Drop here" zone in the navbar, 
            or click the heart icon on any photo to save it.
          </p>
          <a href="/mars-rovers" className="btn-cosmos">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
            </svg>
            Explore Mars Photos
          </a>
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={favorites.map(f => f.id)} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 animate-fade-up">
              {favorites.map((photo) => (
                <SortableFavCard key={photo.id} photo={photo} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

    </div>
  );
}
