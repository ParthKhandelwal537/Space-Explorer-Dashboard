import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useFavorites } from '../context/FavoritesContext';

/**
 * Full-screen image lightbox with zoom, keyboard navigation, and favorite toggle.
 * Rendered via createPortal to document.body so it breaks out of any CSS transform context.
 */
export default function Lightbox({ src, alt, photo, onClose }) {
  const [zoomed, setZoomed] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = photo ? isFavorite(photo.id) : false;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      id="lightbox-overlay"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Full screen image viewer"
    >
      {/* Close button */}
      <button
        id="lightbox-close"
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20
                   border border-white/20 flex items-center justify-center transition-all duration-200
                   text-white hover:text-red-300 z-10"
        aria-label="Close lightbox"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Favorite toggle (if photo data available) */}
      {photo && (
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(photo); }}
          className={`absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center
                      transition-all duration-200 border z-10
                      ${favorited 
                        ? 'bg-red-500/20 border-red-500/40 text-red-400' 
                        : 'bg-white/10 border-white/20 text-white/60 hover:text-red-400'}`}
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg className="w-5 h-5" fill={favorited ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </button>
      )}

      {/* Zoom hint */}
      <span className="absolute top-4 left-1/2 -translate-x-1/2 text-white/40 text-xs font-medium
                       bg-black/40 px-3 py-1.5 rounded-full border border-white/10 z-10">
        Click to {zoomed ? 'zoom out' : 'zoom in'} · ESC to close
      </span>

      {/* Image */}
      <img
        src={src}
        alt={alt}
        onClick={() => setZoomed(z => !z)}
        className={`max-h-[90vh] rounded-xl shadow-2xl transition-all duration-500 
                    ${zoomed ? 'max-w-none w-auto scale-150 cursor-zoom-out' : 'max-w-full object-contain cursor-zoom-in'}`}
        style={{ boxShadow: '0 0 60px rgba(99,102,241,0.2)' }}
      />

      {/* Photo metadata bar */}
      {photo && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3
                        bg-black/50 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 z-10">
          <span className="text-white/70 text-xs">{photo.rover?.name}</span>
          <span className="w-px h-4 bg-white/20" />
          <span className="text-white/70 text-xs">{photo.camera?.full_name || photo.camera?.name}</span>
          <span className="w-px h-4 bg-white/20" />
          <span className="text-white/70 text-xs">{photo.earth_date}</span>
        </div>
      )}
    </div>,
    document.body
  );
}
