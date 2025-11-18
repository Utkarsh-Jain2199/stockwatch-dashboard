'use client';

import React from 'react';
import { Portfolio } from '@/types';
import { formatCurrency, formatPercent, getGainLossColor } from '@/utils/calculations';

interface PortfolioSummaryProps {
  portfolio: Portfolio;
  lastUpdated: Date;
}

export default function PortfolioSummary({ portfolio, lastUpdated }: PortfolioSummaryProps) {
  return (
    <div className="bg-gradient-to-r from-black to-gray-900 rounded-lg shadow-lg p-8 text-yellow-400 border-2 border-yellow-400">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-yellow-400">Portfolio Summary</h2>
        <div className="text-right">
          <div className="text-sm text-yellow-300">Last Updated</div>
          <div className="text-lg font-semibold text-yellow-400">
            {lastUpdated.toLocaleTimeString('en-IN')}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-yellow-400 bg-opacity-10 rounded-lg p-4 backdrop-blur-sm border border-yellow-400 border-opacity-30">
          <div className="text-sm text-black uppercase tracking-wider mb-2">
            Total Investment
          </div>
          <div className="text-2xl font-bold text-black">
            {formatCurrency(portfolio.totalInvestment)}
          </div>
        </div>

        <div className="bg-yellow-400 bg-opacity-10 rounded-lg p-4 backdrop-blur-sm border border-yellow-400 border-opacity-30">
          <div className="text-sm text-black uppercase tracking-wider mb-2">
            Present Value
          </div>
          <div className="text-2xl font-bold text-black">
            {formatCurrency(portfolio.totalPresentValue)}
          </div>
        </div>

        <div className="bg-yellow-400 bg-opacity-10 rounded-lg p-4 backdrop-blur-sm border border-yellow-400 border-opacity-30">
          <div className="text-sm text-black uppercase tracking-wider mb-2">
            Total Gain/Loss
          </div>
          <div className={`text-2xl font-bold ${portfolio.totalGainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {formatCurrency(portfolio.totalGainLoss)}
          </div>
        </div>

        <div className="bg-yellow-400 bg-opacity-10 rounded-lg p-4 backdrop-blur-sm border border-yellow-400 border-opacity-30">
          <div className="text-sm text-black uppercase tracking-wider mb-2">
            Return %
          </div>
          <div className={`text-2xl font-bold ${portfolio.totalGainLossPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {formatPercent(portfolio.totalGainLossPercent)}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-yellow-400 border-opacity-30 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div>
          <div className="text-white">Total Holdings</div>
          <div className="text-xl font-semibold text-white">{portfolio.holdings.length}</div>
        </div>
        <div>
          <div className="text-white">Sectors</div>
          <div className="text-xl font-semibold text-white">{portfolio.sectors.length}</div>
        </div>
        <div>
          <div className="text-white">Profitable Stocks</div>
          <div className="text-xl font-semibold text-green-400">
            {portfolio.holdings.filter(h => h.gainLoss > 0).length}
          </div>
        </div>
        <div>
          <div className="text-white">Loss-Making Stocks</div>
          <div className="text-xl font-semibold text-red-400">
            {portfolio.holdings.filter(h => h.gainLoss < 0).length}
          </div>
        </div>
      </div>
    </div>
  );
}
