import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const FavoritesContext = createContext();

const STORAGE_KEY = 'cosmos-favorites';

function loadFavorites() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // localStorage quota exceeded — silently fail
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites);

  // Persist whenever favorites change
  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const addFavorite = useCallback((photo) => {
    setFavorites(prev => {
      if (prev.some(f => f.id === photo.id)) return prev;
      return [...prev, { 
        id: photo.id,
        img_src: photo.img_src,
        camera: photo.camera,
        rover: photo.rover,
        earth_date: photo.earth_date,
        sol: photo.sol,
        addedAt: Date.now(),
      }];
    });
  }, []);

  const removeFavorite = useCallback((photoId) => {
    setFavorites(prev => prev.filter(f => f.id !== photoId));
  }, []);

  const toggleFavorite = useCallback((photo) => {
    setFavorites(prev => {
      if (prev.some(f => f.id === photo.id)) {
        return prev.filter(f => f.id !== photo.id);
      }
      return [...prev, {
        id: photo.id,
        img_src: photo.img_src,
        camera: photo.camera,
        rover: photo.rover,
        earth_date: photo.earth_date,
        sol: photo.sol,
        addedAt: Date.now(),
      }];
    });
  }, []);

  const isFavorite = useCallback((photoId) => {
    return favorites.some(f => f.id === photoId);
  }, [favorites]);

  const reorderFavorites = useCallback((oldIndex, newIndex) => {
    setFavorites(prev => {
      const updated = [...prev];
      const [moved] = updated.splice(oldIndex, 1);
      updated.splice(newIndex, 0, moved);
      return updated;
    });
  }, []);

  return (
    <FavoritesContext.Provider value={{ 
      favorites, 
      addFavorite, 
      removeFavorite, 
      toggleFavorite, 
      isFavorite, 
      reorderFavorites,
      count: favorites.length 
    }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
