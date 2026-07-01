import { useState, useEffect, useCallback } from 'react';

const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';
const BASE_URL = 'https://api.nasa.gov/mars-photos/api/v1/rovers';

// ── In-memory cache ─────────────────────────
const marsCache = new Map();

// ── Mars-themed images for mock fallback ────────────
const MARS_IMAGES = [
  'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1534996858221-380b92700493?auto=format&fit=crop&q=80&w=600&h=450',
  'https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&q=80&w=600&h=450',
];

/**
 * Fallback mock data generator — NASA Mars Rover API is permanently archived.
 */
function getMockPhotos(rover, camera, page) {
  if (page > 4) return []; // 4 pages of mock data
  
  const mockCameras = [
    { id: 20, name: 'FHAZ', full_name: 'Front Hazard Avoidance Camera' },
    { id: 21, name: 'RHAZ', full_name: 'Rear Hazard Avoidance Camera' },
    { id: 22, name: 'MAST', full_name: 'Mast Camera' },
    { id: 23, name: 'CHEMCAM', full_name: 'Chemistry and Camera Complex' },
    { id: 24, name: 'NAVCAM', full_name: 'Navigation Camera' },
    { id: 25, name: 'MAHLI', full_name: 'Mars Hand Lens Imager' },
  ];

  const earthDates = ['2015-05-30', '2015-06-01', '2015-06-03', '2015-06-05', '2015-06-07', '2015-06-10'];
  const photos = [];

  for (let i = 0; i < 12; i++) {
    const cam = camera !== 'all' 
      ? mockCameras.find(c => c.name.toLowerCase() === camera.toLowerCase()) || mockCameras[i % mockCameras.length]
      : mockCameras[i % mockCameras.length];
    
    const imgId = (page - 1) * 12 + i;

    photos.push({
      id: imgId + 1000,
      sol: 1000 + Math.floor(imgId / 3),
      camera: { ...cam, rover_id: 5 },
      img_src: MARS_IMAGES[imgId % MARS_IMAGES.length],
      earth_date: earthDates[imgId % earthDates.length],
      rover: {
        id: 5,
        name: rover.charAt(0).toUpperCase() + rover.slice(1),
        landing_date: '2012-08-06',
        launch_date: '2011-11-26',
        status: 'active',
      },
    });
  }
  return photos;
}

/**
 * Custom hook for fetching Mars Rover photos with caching, infinite scroll, and mock fallback.
 * @param {string} rover - Rover name (e.g., 'curiosity')
 * @param {string} camera - Camera filter (e.g., 'FHAZ' or 'all')
 * @param {number} page - Page number for pagination
 * @param {string} sol - Sol (Martian day) number
 * @param {string} earthDate - Earth date (YYYY-MM-DD)
 */
export function useMarsRovers(rover, camera, page, sol = '1000', earthDate = '') {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchPhotos = useCallback(async (reset = false) => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        page: page.toString(),
        api_key: NASA_API_KEY,
      });

      // Use earth_date if provided, otherwise use sol
      if (earthDate) {
        params.set('earth_date', earthDate);
      } else {
        params.set('sol', sol || '1000');
      }

      if (camera && camera !== 'all') {
        params.append('camera', camera);
      }

      const url = `${BASE_URL}/${rover}/photos?${params.toString()}`;
      let newPhotos = [];
      const cacheKey = url;

      if (marsCache.has(cacheKey)) {
        newPhotos = marsCache.get(cacheKey);
      } else {
        const res = await fetch(url);

        if (!res.ok) {
          if (res.status === 404 || res.status === 503) {
            console.warn('NASA Mars API is offline. Falling back to mock data.');
            newPhotos = getMockPhotos(rover, camera, page);
          } else {
            const errText = await res.text();
            throw new Error(`API Error ${res.status}: ${res.statusText}`);
          }
        } else {
          const json = await res.json();
          newPhotos = json.photos || [];
        }
        marsCache.set(cacheKey, newPhotos);
      }

      setPhotos(prev => {
        if (reset) return newPhotos;
        const existingIds = new Set(prev.map(p => p.id));
        const filtered = newPhotos.filter(p => !existingIds.has(p.id));
        return [...prev, ...filtered];
      });

      setHasMore(newPhotos.length > 0);
    } catch (err) {
      console.warn('Network error or API offline. Falling back to mock data.', err);
      const mockPhotos = getMockPhotos(rover, camera, page);
      setPhotos(prev => {
        if (reset) return mockPhotos;
        return [...prev, ...mockPhotos];
      });
      setHasMore(mockPhotos.length > 0);
    } finally {
      setLoading(false);
    }
  }, [rover, camera, page, sol, earthDate]);

  useEffect(() => {
    fetchPhotos(page === 1);
  }, [fetchPhotos, page]);

  return { photos, loading, error, hasMore, refetch: () => fetchPhotos(page === 1) };
}
