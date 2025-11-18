'use client';

import React from 'react';
import { SectorSummary } from '@/types';
import { formatCurrency, formatPercent, getGainLossColor, getGainLossBgColor } from '@/utils/calculations';
import PortfolioTable from './PortfolioTable';

interface SectorViewProps {
  sectors: SectorSummary[];
}

export default function SectorView({ sectors }: SectorViewProps) {
  const [expandedSectors, setExpandedSectors] = React.useState<Set<string>>(new Set());

  const toggleSector = (sectorName: string) => {
    const newExpanded = new Set(expandedSectors);
    if (newExpanded.has(sectorName)) {
      newExpanded.delete(sectorName);
    } else {
      newExpanded.add(sectorName);
    }
    setExpandedSectors(newExpanded);
  };

  return (
    <div className="space-y-4">
      {sectors.map((sector) => {
        const isExpanded = expandedSectors.has(sector.sector);
        
        return (
          <div 
            key={sector.sector} 
            className="border-2 border-yellow-400 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <button
              onClick={() => toggleSector(sector.sector)}
              className={`w-full px-6 py-4 flex items-center justify-between bg-black hover:bg-gray-900 transition-opacity`}
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-xl font-bold text-white">
                    {sector.sector}
                  </span>
                  <span className="text-sm text-gray-300">
                    ({sector.stocks.length} stocks)
                  </span>
                </div>
                <span className="text-2xl text-yellow-400">
                  {isExpanded ? '▼' : '▶'}
                </span>
              </div>

              <div className="flex items-center space-x-8">
                <div className="text-right">
                  <div className="text-xs text-yellow-300 uppercase tracking-wider">
                    Investment
                  </div>
                  <div className="text-lg font-semibold text-yellow-400">
                    {formatCurrency(sector.totalInvestment)}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-yellow-300 uppercase tracking-wider">
                    Present Value
                  </div>
                  <div className="text-lg font-semibold text-yellow-400">
                    {formatCurrency(sector.totalPresentValue)}
                  </div>
                </div>

                <div className="text-right min-w-[180px]">
                  <div className="text-xs text-yellow-300 uppercase tracking-wider">
                    Gain/Loss
                  </div>
                  <div className={`text-lg font-bold ${getGainLossColor(sector.gainLoss)}`}>
                    {formatCurrency(sector.gainLoss)}
                  </div>
                  <div className={`text-sm font-semibold ${getGainLossColor(sector.gainLoss)}`}>
                    {formatPercent(sector.gainLossPercent)}
                  </div>
                </div>
              </div>
            </button>

            {isExpanded && (
              <div className="p-6 bg-gray-900 border-t-2 border-yellow-400">
                <PortfolioTable holdings={sector.stocks} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
