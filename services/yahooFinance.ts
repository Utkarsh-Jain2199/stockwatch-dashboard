import axios from 'axios';
import * as cheerio from 'cheerio';

export interface YahooFinanceData {
  symbol: string;
  price: number;
  currency: string;
  change: number;
  changePercent: number;
}

export async function fetchYahooFinancePrice(symbol: string): Promise<YahooFinanceData> {
  try {
    const url = `https://finance.yahoo.com/quote/${symbol}`;
    
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
      timeout: 10000
    });
    
    const $ = cheerio.load(response.data);
    
    const priceText = $('fin-streamer[data-symbol="' + symbol + '"][data-field="regularMarketPrice"]').attr('data-value') ||
                      $('fin-streamer[data-field="regularMarketPrice"]').first().attr('data-value');
    
    const changeText = $('fin-streamer[data-symbol="' + symbol + '"][data-field="regularMarketChange"]').attr('data-value') ||
                       $('fin-streamer[data-field="regularMarketChange"]').first().attr('data-value');
    
    const changePercentText = $('fin-streamer[data-symbol="' + symbol + '"][data-field="regularMarketChangePercent"]').attr('data-value') ||
                              $('fin-streamer[data-field="regularMarketChangePercent"]').first().attr('data-value');
    
    if (!priceText) {
      throw new Error(`Could not extract price for ${symbol}`);
    }
    
    return {
      symbol,
      price: parseFloat(priceText),
      currency: 'INR',
      change: changeText ? parseFloat(changeText) : 0,
      changePercent: changePercentText ? parseFloat(changePercentText) : 0
    };
    
  } catch (error) {
    console.error(`Error fetching Yahoo Finance data for ${symbol}:`, error);
    throw new Error(`Failed to fetch price for ${symbol}`);
  }
}

export async function fetchMultipleYahooFinancePrices(
  symbols: string[]
): Promise<Map<string, YahooFinanceData>> {
  const results = new Map<string, YahooFinanceData>();
  
  const batchSize = 5;
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  
  for (let i = 0; i < symbols.length; i += batchSize) {
    const batch = symbols.slice(i, i + batchSize);
    
    const batchPromises = batch.map(async (symbol) => {
      try {
        const data = await fetchYahooFinancePrice(symbol);
        results.set(symbol, data);
      } catch (error) {
        console.error(`Failed to fetch data for ${symbol}`);
        results.set(symbol, {
          symbol,
          price: 0,
          currency: 'INR',
          change: 0,
          changePercent: 0
        });
      }
    });
    
    await Promise.all(batchPromises);
    
    if (i + batchSize < symbols.length) {
      await delay(1000);
    }
  }
  
  return results;
}
