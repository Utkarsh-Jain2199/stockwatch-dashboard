import { NextRequest, NextResponse } from 'next/server';
import { fetchGoogleFinanceData } from '@/services/googleFinance';
import { cache } from '@/utils/cache';
import { StockFinancialsResponse, ApiResponse } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const symbol = searchParams.get('symbol');
    
    if (!symbol) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Symbol parameter is required',
        timestamp: new Date()
      }, { status: 400 });
    }
    
    // Check cache first
    const cacheKey = `financials:${symbol}`;
    const cachedData = cache.get<StockFinancialsResponse>(cacheKey);
    
    if (cachedData) {
      console.log(`Cache hit for financials ${symbol}`);
      return NextResponse.json<ApiResponse<StockFinancialsResponse>>({
        success: true,
        data: cachedData,
        timestamp: new Date()
      });
    }
    
    console.log(`Fetching financials for ${symbol} from Google Finance`);
    const googleData = await fetchGoogleFinanceData(symbol);
    
    const response: StockFinancialsResponse = {
      symbol: googleData.symbol,
      peRatio: googleData.peRatio,
      latestEarnings: googleData.latestEarnings
    };
    
    cache.set(cacheKey, response, 60);
    
    return NextResponse.json<ApiResponse<StockFinancialsResponse>>({
      success: true,
      data: response,
      timestamp: new Date()
    });
    
  } catch (error) {
    console.error('Error in stock-financials API:', error);
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch stock financials',
      timestamp: new Date()
    }, { status: 500 });
  }
}
