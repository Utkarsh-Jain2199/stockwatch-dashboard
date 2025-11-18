'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Portfolio, ApiResponse } from '@/types';
import PortfolioSummary from '@/components/PortfolioSummary';
import PortfolioTable from '@/components/PortfolioTable';
import SectorView from '@/components/SectorView';
import LoadingSpinner, { ErrorDisplay, UpdatingIndicator } from '@/components/LoadingSpinner';

export default function DashboardPage() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'table' | 'sector'>('sector');

  const fetchPortfolio = async (isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        setUpdating(true);
      } else {
        setLoading(true);
      }
      
      setError(null);
      
      const response = await axios.get<ApiResponse<Portfolio>>('/api/portfolio');
      
      if (response.data.success && response.data.data) {
        setPortfolio(response.data.data);
        setLastUpdated(new Date());
      } else {
        throw new Error(response.data.error || 'Failed to fetch portfolio data');
      }
    } catch (err) {
      console.error('Error fetching portfolio:', err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
      setUpdating(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  useEffect(() => {
    if (!portfolio) return;
    
    const intervalId = setInterval(() => {
      console.log('Auto-refreshing portfolio data...');
      fetchPortfolio(true);
    }, 15000);
    
    return () => clearInterval(intervalId);
  }, [portfolio]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorDisplay error={error} onRetry={() => fetchPortfolio()} />;
  }

  if (!portfolio) {
    return <ErrorDisplay error="No portfolio data available" onRetry={() => fetchPortfolio()} />;
  }

  return (
    <div className="min-h-screen bg-black">
      {updating && <UpdatingIndicator />}

      <header className="bg-gray-900 shadow-sm border-b-2 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-yellow-400">
                StockWatch Dashboard
              </h1>
              <p className="mt-2 text-sm text-yellow-300">
                Real-time portfolio tracking with live market data
              </p>
            </div>
            
            <div className="flex items-center space-x-2 bg-gray-800 rounded-lg p-1 border border-yellow-400">
              <button
                onClick={() => setViewMode('sector')}
                className={`px-4 py-2 rounded-md font-semibold transition-colors ${
                  viewMode === 'sector'
                    ? 'bg-yellow-400 text-black shadow-sm'
                    : 'text-yellow-400 hover:text-yellow-300'
                }`}
              >
                Sector View
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-md font-semibold transition-colors ${
                  viewMode === 'table'
                    ? 'bg-yellow-400 text-black shadow-sm'
                    : 'text-yellow-400 hover:text-yellow-300'
                }`}
              >
                Table View
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <PortfolioSummary portfolio={portfolio} lastUpdated={lastUpdated} />

        <div className="bg-yellow-400 bg-opacity-10 border-2 border-yellow-400 rounded-lg p-4 flex items-center space-x-2">
          <span className="text-yellow-400 text-xl">🔄</span>
          <p className="text-sm text-black">
            <strong className="text-black">Auto-refresh enabled:</strong> Portfolio data updates every 15 seconds with live market prices
          </p>
        </div>

        {viewMode === 'sector' ? (
          <div>
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">
              Holdings by Sector
            </h2>
            <SectorView sectors={portfolio.sectors} />
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">
              All Holdings
            </h2>
            <PortfolioTable holdings={portfolio.holdings} />
          </div>
        )}

        <div className="bg-yellow-400 bg-opacity-10 border-2 border-yellow-400 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-black mb-2">
            ⚠️ Important Disclaimer
          </h3>
          <p className="text-xs text-black">
            This dashboard uses web scraping to fetch data from Yahoo Finance and Google Finance. 
            Data accuracy may vary and scraping may occasionally fail due to website changes or rate limiting. 
            This tool is for educational purposes only and should not be used for actual investment decisions. 
            Always verify data with official sources before making any financial decisions.
          </p>
        </div>
      </main>

      <footer className="bg-gray-900 border-t-2 border-yellow-400 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-yellow-300">
          <p className="text-yellow-400 font-semibold">Built with Next.js, TypeScript, Tailwind CSS, and React Table</p>
          <p className="mt-1">Data sources: Yahoo Finance (CMP) & Google Finance (P/E Ratio, Earnings)</p>
        </div>
      </footer>
    </div>
  );
}
