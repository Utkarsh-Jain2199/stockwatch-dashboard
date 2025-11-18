import { Stock, PortfolioHolding, SectorSummary, Portfolio, LiveStockData } from '@/types';

export function calculateHolding(
  stock: Stock, 
  liveData: LiveStockData
): PortfolioHolding {
  const investment = stock.purchasePrice * stock.quantity;
  const presentValue = liveData.cmp * stock.quantity;
  const gainLoss = presentValue - investment;
  const gainLossPercent = (gainLoss / investment) * 100;

  return {
    ...stock,
    investment,
    portfolioPercent: 0,
    cmp: liveData.cmp,
    presentValue,
    gainLoss,
    gainLossPercent,
    peRatio: liveData.peRatio,
    latestEarnings: liveData.latestEarnings
  };
}

export function calculatePortfolioPercentages(
  holdings: PortfolioHolding[]
): PortfolioHolding[] {
  const totalInvestment = holdings.reduce((sum, h) => sum + h.investment, 0);
  
  return holdings.map(holding => ({
    ...holding,
    portfolioPercent: (holding.investment / totalInvestment) * 100
  }));
}

export function groupBySector(holdings: PortfolioHolding[]): SectorSummary[] {
  const sectorMap = new Map<string, PortfolioHolding[]>();
  
  holdings.forEach(holding => {
    const existing = sectorMap.get(holding.sector) || [];
    existing.push(holding);
    sectorMap.set(holding.sector, existing);
  });
  
  const sectors: SectorSummary[] = [];
  
  sectorMap.forEach((stocks, sector) => {
    const totalInvestment = stocks.reduce((sum, s) => sum + s.investment, 0);
    const totalPresentValue = stocks.reduce((sum, s) => sum + s.presentValue, 0);
    const gainLoss = totalPresentValue - totalInvestment;
    const gainLossPercent = (gainLoss / totalInvestment) * 100;
    
    sectors.push({
      sector,
      totalInvestment,
      totalPresentValue,
      gainLoss,
      gainLossPercent,
      stocks
    });
  });
  
  return sectors.sort((a, b) => b.totalInvestment - a.totalInvestment);
}

export function calculatePortfolio(holdings: PortfolioHolding[]): Portfolio {
  const holdingsWithPercentages = calculatePortfolioPercentages(holdings);
  const sectors = groupBySector(holdingsWithPercentages);
  
  const totalInvestment = holdingsWithPercentages.reduce((sum, h) => sum + h.investment, 0);
  const totalPresentValue = holdingsWithPercentages.reduce((sum, h) => sum + h.presentValue, 0);
  const totalGainLoss = totalPresentValue - totalInvestment;
  const totalGainLossPercent = (totalGainLoss / totalInvestment) * 100;
  
  return {
    holdings: holdingsWithPercentages,
    sectors,
    totalInvestment,
    totalPresentValue,
    totalGainLoss,
    totalGainLossPercent
  };
}

export function formatCurrency(value: number, currency: string = '₹'): string {
  return `${currency}${value.toLocaleString('en-IN', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}`;
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function getGainLossColor(value: number): string {
  return value >= 0 ? 'text-green-400' : 'text-red-400';
}

export function getGainLossBgColor(value: number): string {
  return value >= 0 ? 'bg-green-900 bg-opacity-30' : 'bg-red-900 bg-opacity-30';
}
