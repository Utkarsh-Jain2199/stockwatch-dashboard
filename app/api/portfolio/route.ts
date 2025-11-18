import { NextRequest, NextResponse } from 'next/server';
import { samplePortfolio } from '@/data/portfolio';
import { fetchYahooFinancePrice } from '@/services/yahooFinance';
import { fetchGoogleFinanceData } from '@/services/googleFinance';
import { calculateHolding, calculatePortfolio } from '@/utils/calculations';
import { cache } from '@/utils/cache';
import { Portfolio, ApiResponse, LiveStockData, PortfolioHolding } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const cacheKey = 'portfolio:full';
    const cachedPortfolio = cache.get<Portfolio>(cacheKey);
    
    if (cachedPortfolio) {
      console.log('Cache hit! Returning cached portfolio');
      return NextResponse.json<ApiResponse<Portfolio>>({
        success: true,
        data: cachedPortfolio,
        timestamp: new Date()
      });
    }
    
    console.log('Cache miss - fetching fresh data from Yahoo & Google...');
    
    const liveDataPromises = samplePortfolio.map(async (stock) => {
      try {
        const [priceData, financialsData] = await Promise.all([
          fetchYahooFinancePrice(stock.symbol),
          fetchGoogleFinanceData(stock.symbol)
        ]);
        
        const liveData: LiveStockData = {
          cmp: priceData.price,
          peRatio: financialsData.peRatio,
          latestEarnings: financialsData.latestEarnings,
          lastUpdated: new Date()
        };
        
        return { stock, liveData };
      } catch (error) {
        console.error(`Error fetching data for ${stock.symbol}:`, error);
        
        const fallbackData: LiveStockData = {
          cmp: stock.purchasePrice,
          peRatio: null,
          latestEarnings: null,
          lastUpdated: new Date()
        };
        
        return { stock, liveData: fallbackData };
      }
    });
    
    const stocksWithLiveData = await Promise.all(liveDataPromises);
    
    const holdings: PortfolioHolding[] = stocksWithLiveData.map(({ stock, liveData }) => 
      calculateHolding(stock, liveData)
    );
    
    const portfolio = calculatePortfolio(holdings);
    
    cache.set(cacheKey, portfolio, 15);
    
    return NextResponse.json<ApiResponse<Portfolio>>({
      success: true,
      data: portfolio,
      timestamp: new Date()
    });
    
  } catch (error) {
    console.error('Error in portfolio API:', error);
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch portfolio data',
      timestamp: new Date()
    }, { status: 500 });
  }
}
