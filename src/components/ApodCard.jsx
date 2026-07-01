import { useState, useCallback } from 'react';
import Lightbox from './Lightbox';

/**
 * Main APOD card displaying the image/video, title, date, copyright,
 * explanation, and metadata badges.
 */
export default function ApodCard({ data, onDateChange, selectedDate }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [explanation, setExplanation] = useState(false);

  const isVideo = data.media_type === 'video';
  const today = new Date().toISOString().split('T')[0];

  const handleDateChange = useCallback((e) => {
    onDateChange(e.target.value);
  }, [onDateChange]);

  // Format date nicely
  const formattedDate = data.date
    ? new Date(data.date + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      })
    : '';

  return (
    <>
      <div className="w-full max-w-5xl mx-auto animate-fade-up">

        {/* Header card */}
        <div className="glass-card p-6 sm:p-8 mb-5">
          {/* Top row: title + date picker */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
            <div className="flex-1 min-w-0">
              {/* Badge row */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="badge bg-cosmos-500/20 border-cosmos-500/30 text-cosmos-300">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292Z" />
                  </svg>
                  NASA APOD
                </span>
                <span className="badge bg-nebula-500/15 border-nebula-500/25 text-nebula-300">
                  {data.media_type === 'video' ? '🎬 Video' : '📷 Image'}
                </span>
                {data.copyright && (
                  <span className="badge bg-stardust-500/15 border-stardust-500/25 text-stardust-300 truncate max-w-xs">
                    © {data.copyright.replace('\n', ' ')}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="font-display text-2xl sm:text-3xl font-bold gradient-text leading-tight mb-2">
                {data.title}
              </h1>

              {/* Date */}
              <p className="text-gray-500 dark:text-white/40 text-sm flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-cosmos-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                </svg>
                {formattedDate}
              </p>
            </div>

            {/* Date picker */}
            <div className="flex flex-col gap-2 shrink-0">
              <label htmlFor="apod-date-picker" className="text-gray-500 dark:text-white/40 text-xs font-medium uppercase tracking-wider">
                Pick a date
              </label>
              <input
                id="apod-date-picker"
                type="date"
                className="date-input"
                value={selectedDate}
                min="1995-06-16"
                max={today}
                onChange={handleDateChange}
                aria-label="Select date for APOD"
              />
            </div>
          </div>

          {/* Media area */}
          <div className="relative rounded-2xl overflow-hidden group" style={{ minHeight: '240px' }}>
            {!isVideo ? (
              <>
                {/* Loading shimmer behind image */}
                {!imgLoaded && (
                  <div className="skeleton absolute inset-0 rounded-2xl" style={{ aspectRatio: '16/9' }} />
                )}
                <img
                  id="apod-image"
                  src={data.url}
                  alt={data.title}
                  className={`w-full object-cover rounded-2xl transition-all duration-700 cursor-pointer
                              group-hover:scale-[1.01] ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                  style={{ maxHeight: '600px', objectFit: 'cover' }}
                  onLoad={() => setImgLoaded(true)}
                  onClick={() => setLightboxOpen(true)}
                  loading="lazy"
                />
                {/* Overlay hint */}
                {imgLoaded && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 via-transparent to-transparent
                                  opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                  flex items-end justify-center pb-6">
                    <span className="text-white/80 text-sm font-medium flex items-center gap-2
                                     bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 15.803m10.607 0A7.5 7.5 0 0 1 5.196 15.803M10 10v4m2-2H8" />
                      </svg>
                      Click to expand
                    </span>
                  </div>
                )}
              </>
            ) : (
              <div className="relative w-full rounded-2xl overflow-hidden" style={{ paddingTop: '56.25%' }}>
                <iframe
                  id="apod-video"
                  src={data.url}
                  title={data.title}
                  className="absolute inset-0 w-full h-full rounded-2xl"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              </div>
            )}
          </div>
        </div>

        {/* Explanation card */}
        <div className="glass-card p-6 sm:p-8 mb-5">
          <button
            id="toggle-explanation"
            onClick={() => setExplanation(e => !e)}
            className="flex items-center justify-between w-full text-left group"
            aria-expanded={explanation}
            aria-controls="explanation-text"
          >
            <h2 className="font-display text-lg font-semibold text-gray-900 dark:text-white group-hover:text-cosmos-500 dark:group-hover:text-cosmos-300 transition-colors duration-200 flex items-center gap-2">
              <svg className="w-5 h-5 text-cosmos-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
              </svg>
              Explanation
            </h2>
            <svg
              className={`w-5 h-5 text-gray-400 dark:text-white/40 transition-transform duration-300 ${explanation ? 'rotate-180' : ''}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </button>

          <div
            id="explanation-text"
            className={`overflow-hidden transition-all duration-500 ${explanation ? 'max-h-[2000px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
          >
            <p className="text-gray-700 dark:text-white/70 text-sm sm:text-base leading-relaxed">
              {data.explanation}
            </p>
          </div>

          {!explanation && (
            <p className="text-gray-400 dark:text-white/30 text-xs mt-2 italic">Click to read the full explanation...</p>
          )}
        </div>

        {/* HD link (for images only) */}
        {!isVideo && data.hdurl && (
          <div className="flex justify-center pb-8">
            <a
              id="hd-download-link"
              href={data.hdurl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cosmos"
              aria-label="View HD version of this APOD image"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              View in Full HD
            </a>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && !isVideo && (
        <Lightbox
          src={data.hdurl || data.url}
          alt={data.title}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
