/**
 * Error state card shown when the NASA API fetch fails.
 */
export default function ErrorCard({ message, onRetry }) {
  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-up">
      <div className="glass-card p-10 text-center">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
              />
            </svg>
          </div>
        </div>

        <h2 className="font-display text-xl font-semibold text-white mb-2">
          Houston, we have a problem
        </h2>
        <p className="text-white/50 text-sm mb-8 max-w-sm mx-auto leading-relaxed">
          {message || 'Unable to fetch today\'s astronomy picture. Please check your connection and try again.'}
        </p>

        <button
          id="retry-button"
          onClick={onRetry}
          className="btn-cosmos"
          aria-label="Retry fetching APOD data"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
          Try Again
        </button>
      </div>
    </div>
  );
}
