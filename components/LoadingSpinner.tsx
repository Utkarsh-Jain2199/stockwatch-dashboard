'use client';

import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-yellow-400 border-t-transparent"></div>
        <p className="mt-4 text-xl text-yellow-400 font-semibold">Loading Portfolio Data...</p>
        <p className="mt-2 text-sm text-yellow-300">Fetching live market prices</p>
      </div>
    </div>
  );
}

interface ErrorDisplayProps {
  error: string;
  onRetry?: () => void;
}

export function ErrorDisplay({ error, onRetry }: ErrorDisplayProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="bg-gray-900 border-2 border-yellow-400 rounded-lg shadow-lg p-8 max-w-md text-center">
        <div className="text-yellow-400 text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">Error Loading Data</h2>
        <p className="text-yellow-300 mb-6">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-yellow-400 text-black px-6 py-2 rounded-lg hover:bg-yellow-300 transition-colors font-semibold"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}

export function UpdatingIndicator() {
  return (
    <div className="fixed top-4 right-4 bg-yellow-400 text-black px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2 animate-pulse border-2 border-black">
      <div className="animate-spin rounded-full h-4 w-4 border-2 border-black border-t-transparent"></div>
      <span className="font-semibold">Updating...</span>
    </div>
  );
}
