import { useState, forwardRef } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useFavorites } from '../context/FavoritesContext';
import Lightbox from './Lightbox';

/**
 * Mars Rover photo card with drag-and-drop support and favorite toggle.
 * Renders inside VirtuosoGrid as a responsive card with image, metadata, and actions.
 */
const RoverPhotoCard = forwardRef(function RoverPhotoCard({ photo, style, className }, ref) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(photo.id);

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `photo-${photo.id}`,
    data: { photo },
  });

  const dragStyle = transform ? {
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.6 : 1,
  } : {};

  return (
    <div
      ref={(node) => {
        setNodeRef(node);
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      style={{ ...style, ...dragStyle }}
      className={`p-2 ${className || ''}`}
      {...attributes}
    >
      <div className={`photo-card h-full flex flex-col group ${isDragging ? 'ring-2 ring-cosmos-400/50 rotate-2' : ''}`}>
        {/* Image area */}
        <div 
          className="relative aspect-[4/3] overflow-hidden cursor-grab active:cursor-grabbing"
          {...listeners}
        >
          {!imgLoaded && (
            <div className="skeleton absolute inset-0" />
          )}
          <img
            src={photo.img_src}
            alt={`Mars by ${photo.rover?.name || 'Rover'} - ${photo.camera?.name || 'Camera'}`}
            className={`w-full h-full object-cover transition-all duration-500
                        group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImgLoaded(true)}
            loading="lazy"
            draggable={false}
          />

          {/* Hover overlay with click to expand */}
          {imgLoaded && (
            <div 
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300
                          flex items-end p-3"
            >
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

          {/* Drag hint badge */}
          <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="text-[10px] font-medium bg-black/50 backdrop-blur-sm text-white/70 px-2 py-0.5 rounded-md border border-white/10">
              ⠿ Drag to save
            </span>
          </div>

          {/* Favorite button */}
          <button
            onClick={(e) => { e.stopPropagation(); toggleFavorite(photo); }}
            className={`fav-heart absolute top-2 right-2 ${favorited ? 'active' : ''}`}
            aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <svg className="w-4 h-4" fill={favorited ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
          </button>
        </div>

        {/* Metadata footer */}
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

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          src={photo.img_src}
          alt={`Mars by ${photo.rover?.name || 'Rover'} - ${photo.camera?.name || 'Camera'}`}
          photo={photo}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
});

export default RoverPhotoCard;
