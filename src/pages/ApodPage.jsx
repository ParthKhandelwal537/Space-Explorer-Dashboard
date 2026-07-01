import { useState } from 'react';
import ApodCard from '../components/ApodCard';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorCard from '../components/ErrorCard';
import { useApod } from '../hooks/useApod';

export default function ApodPage() {
  const [selectedDate, setSelectedDate] = useState('');
  const { data, loading, error, refetch } = useApod(selectedDate);

  return (
    <>
      {/* ── Hero section ───────────────────────── */}
      <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-12 pb-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                        bg-cosmos-500/10 border border-cosmos-500/20 text-cosmos-300 text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-cosmos-400 animate-pulse" />
          Powered by NASA Open APIs
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
          <span className="gradient-text">Astronomy Picture</span>
          <br />
          <span className="text-gray-800 dark:text-white/90">of the Day</span>
        </h1>

        <p className="text-gray-500 dark:text-white/50 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Every day, NASA publishes a different image or video of our fascinating universe,
          along with a brief explanation written by a professional astronomer.
        </p>
      </section>

      {/* ── APOD Content ───────────────────────── */}
      <main id="main-content" className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pb-16">
        {loading && <SkeletonLoader />}
        {!loading && error && <ErrorCard message={error} onRetry={refetch} />}
        {!loading && !error && data && (
          <ApodCard
            data={data}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
        )}
      </main>
    </>
  );
}
