import { Routes, Route, NavLink } from 'react-router-dom';
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useState } from 'react';
import StarField from './components/StarField';
import FavoriteDropZone from './components/FavoriteDropZone';
import ApodPage from './pages/ApodPage';
import MarsRoverPage from './pages/MarsRoverPage';
import FavoritesPage from './pages/FavoritesPage';
import { useTheme } from './context/ThemeContext';
import { useFavorites } from './context/FavoritesContext';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { addFavorite, count: favCount } = useFavorites();
  const [draggedPhoto, setDraggedPhoto] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragStart = (event) => {
    const photo = event.active.data?.current?.photo;
    if (photo) setDraggedPhoto(photo);
  };

  const handleDragEnd = (event) => {
    const { over, active } = event;
    if (over?.id === 'favorites-drop-zone' && active.data?.current?.photo) {
      addFavorite(active.data.current.photo);
    }
    setDraggedPhoto(null);
  };

  const handleDragCancel = () => {
    setDraggedPhoto(null);
  };

  const isDark = theme === 'dark';

  return (
    <DndContext 
      sensors={sensors} 
      onDragStart={handleDragStart} 
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className={`relative min-h-screen ${isDark ? 'bg-star-gradient' : 'bg-star-gradient-light'}`}>
        {/* Animated star background (dark mode only) */}
        {isDark && <StarField />}

        {/* Ambient glow orbs */}
        <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
          <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse-slow ${isDark ? 'bg-cosmos-600/10' : 'bg-cosmos-300/10'}`} />
          <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl animate-pulse-slow animation-delay-200 ${isDark ? 'bg-nebula-600/8' : 'bg-nebula-300/8'}`} />
          <div className={`absolute top-3/4 left-1/2 w-72 h-72 rounded-full blur-3xl animate-pulse-slow animation-delay-400 ${isDark ? 'bg-stardust-600/8' : 'bg-stardust-300/8'}`} />
        </div>

        {/* Main layout */}
        <div className="relative z-10 flex flex-col min-h-screen">

          {/* ── Navbar ─────────────────────────────── */}
          <header className={`sticky top-0 z-30 border-b backdrop-blur-xl ${isDark ? 'border-white/5 bg-black/20' : 'border-gray-200/50 bg-white/70'}`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
              
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cosmos-500 to-nebula-500 flex items-center justify-center shadow-cosmos">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                    />
                  </svg>
                </div>
                <span className="font-display font-bold text-lg gradient-text hidden sm:inline">CosmosView</span>
              </div>

              {/* Navigation */}
              <nav className="flex items-center gap-1">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => 
                    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive 
                        ? (isDark ? 'bg-white/10 text-white' : 'bg-cosmos-100 text-cosmos-700') 
                        : (isDark ? 'text-white/60 hover:text-white hover:bg-white/5' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100')
                    }`
                  }
                  end
                >
                  APOD
                </NavLink>
                <NavLink 
                  to="/mars-rovers" 
                  className={({ isActive }) => 
                    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive 
                        ? (isDark ? 'bg-white/10 text-white' : 'bg-cosmos-100 text-cosmos-700') 
                        : (isDark ? 'text-white/60 hover:text-white hover:bg-white/5' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100')
                    }`
                  }
                >
                  Mars
                </NavLink>
                <NavLink 
                  to="/favorites" 
                  className={({ isActive }) => 
                    `relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive 
                        ? (isDark ? 'bg-white/10 text-white' : 'bg-cosmos-100 text-cosmos-700') 
                        : (isDark ? 'text-white/60 hover:text-white hover:bg-white/5' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100')
                    }`
                  }
                >
                  Favorites
                  {favCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                      {favCount > 9 ? '9+' : favCount}
                    </span>
                  )}
                </NavLink>
              </nav>

              {/* Right actions */}
              <div className="flex items-center gap-2">
                {/* Favorites drop zone (visible during drag) */}
                <FavoriteDropZone />

                {/* Theme toggle */}
                <button
                  onClick={toggleTheme}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 border
                    ${isDark 
                      ? 'bg-white/5 border-white/10 text-yellow-300 hover:bg-white/10' 
                      : 'bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200'}`}
                  aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                >
                  {isDark ? (
                    <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </header>

          {/* ── Page Content ───────────────────────── */}
          <Routes>
            <Route path="/" element={<ApodPage />} />
            <Route path="/mars-rovers" element={<MarsRoverPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>

          {/* ── Footer ─────────────────────────────── */}
          <footer className={`border-t py-6 text-center mt-auto ${isDark ? 'border-white/5' : 'border-gray-200/50'}`}>
            <p className={`text-xs ${isDark ? 'text-white/25' : 'text-gray-400'}`}>
              Built with{' '}
              <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="text-cosmos-400 hover:text-cosmos-300 transition-colors">React</a>{' '}
              +{' '}
              <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer" className="text-cosmos-400 hover:text-cosmos-300 transition-colors">Vite</a>{' '}
              +{' '}
              <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="text-cosmos-400 hover:text-cosmos-300 transition-colors">Tailwind CSS</a>
              {' '}· Data by{' '}
              <a href="https://api.nasa.gov" target="_blank" rel="noopener noreferrer" className="text-cosmos-400 hover:text-cosmos-300 transition-colors">NASA Open API</a>
            </p>
          </footer>
        </div>
      </div>

      {/* ── Drag overlay (floating ghost) ───────── */}
      <DragOverlay>
        {draggedPhoto ? (
          <div className="w-48 h-36 rounded-xl overflow-hidden shadow-2xl ring-2 ring-cosmos-400/60 rotate-3 opacity-90">
            <img src={draggedPhoto.img_src} alt="" className="w-full h-full object-cover" />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
