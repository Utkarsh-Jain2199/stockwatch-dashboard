export interface Stock {
  id: string;
  particulars: string;
  purchasePrice: number;
  quantity: number;
  exchange: string;
  sector: string;
  symbol: string;
}

export interface LiveStockData {
  cmp: number;
  peRatio: number | null;
  latestEarnings: string | null;
  lastUpdated: Date;
}

export interface PortfolioHolding extends Stock {
  investment: number;
  portfolioPercent: number;
  cmp: number;
  presentValue: number;
  gainLoss: number;
  gainLossPercent: number;
  peRatio: number | null;
  latestEarnings: string | null;
}

export interface SectorSummary {
  sector: string;
  totalInvestment: number;
  totalPresentValue: number;
  gainLoss: number;
  gainLossPercent: number;
  stocks: PortfolioHolding[];
}

export interface Portfolio {
  holdings: PortfolioHolding[];
  sectors: SectorSummary[];
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
}

export interface StockPriceResponse {
  symbol: string;
  price: number;
  currency: string;
  exchange: string;
}

export interface StockFinancialsResponse {
  symbol: string;
  peRatio: number | null;
  latestEarnings: string | null;
}
