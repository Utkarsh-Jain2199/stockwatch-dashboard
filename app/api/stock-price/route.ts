import { NextRequest, NextResponse } from 'next/server';
import { fetchYahooFinancePrice } from '@/services/yahooFinance';
import { cache } from '@/utils/cache';
import { StockPriceResponse, ApiResponse } from '@/types';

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
    
    // Check cache first to reduce API calls
    const cacheKey = `price:${symbol}`;
    const cachedData = cache.get<StockPriceResponse>(cacheKey);
    
    if (cachedData) {
      console.log(`Cache hit for ${symbol}`);
      return NextResponse.json<ApiResponse<StockPriceResponse>>({
        success: true,
        data: cachedData,
        timestamp: new Date()
      });
    }
    
    console.log(`Fetching price for ${symbol} from Yahoo Finance`);
    const yahooData = await fetchYahooFinancePrice(symbol);
    
    const response: StockPriceResponse = {
      symbol: yahooData.symbol,
      price: yahooData.price,
      currency: yahooData.currency,
      exchange: 'NSE'
    };
    
    cache.set(cacheKey, response, 15);
    
    return NextResponse.json<ApiResponse<StockPriceResponse>>({
      success: true,
      data: response,
      timestamp: new Date()
    });
    
  } catch (error) {
    console.error('Error in stock-price API:', error);
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch stock price',
      timestamp: new Date()
    }, { status: 500 });
  }
}
