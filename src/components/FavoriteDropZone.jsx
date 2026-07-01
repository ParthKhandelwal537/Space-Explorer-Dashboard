import { useDroppable } from '@dnd-kit/core';
import { useFavorites } from '../context/FavoritesContext';

/**
 * Persistent drop zone for adding photos to favorites via drag-and-drop.
 * Shows a visual indicator when dragging over it.
 */
export default function FavoriteDropZone() {
  const { isOver, setNodeRef } = useDroppable({ id: 'favorites-drop-zone' });
  const { count } = useFavorites();

  return (
    <div
      ref={setNodeRef}
      className={`
        relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium
        transition-all duration-300 cursor-default select-none
        ${isOver 
          ? 'bg-cosmos-500/30 border-cosmos-400 scale-105 shadow-cosmos ring-2 ring-cosmos-400/50' 
          : 'bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10'
        }
      `}
    >
      {/* Heart icon */}
      <svg 
        className={`w-4.5 h-4.5 transition-all duration-300 ${isOver ? 'text-red-400 scale-125' : 'text-gray-500 dark:text-white/60'}`}
        fill={isOver ? 'currentColor' : 'none'}
        viewBox="0 0 24 24" 
        stroke="currentColor" 
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>

      <span className={`transition-colors duration-300 ${isOver ? 'text-cosmos-300' : 'text-gray-600 dark:text-white/70'}`}>
        {isOver ? 'Drop to save!' : 'Drop here'}
      </span>

      {/* Badge counter */}
      {count > 0 && (
        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-lg">
          {count > 99 ? '99+' : count}
        </span>
      )}

      {/* Glow ring when active */}
      {isOver && (
        <div className="absolute inset-0 rounded-xl animate-drop-glow pointer-events-none" />
      )}
    </div>
  );
}
