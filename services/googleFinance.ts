import axios from 'axios';
import * as cheerio from 'cheerio';

export interface GoogleFinanceData {
  symbol: string;
  peRatio: number | null;
  latestEarnings: string | null;
}

export async function fetchGoogleFinanceData(symbol: string): Promise<GoogleFinanceData> {
  try {
    const googleSymbol = convertToGoogleSymbol(symbol);
    const url = `https://www.google.com/finance/quote/${googleSymbol}`;
    
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
      timeout: 10000
    });
    
    const $ = cheerio.load(response.data);
    
    let peRatio: number | null = null;
    let latestEarnings: string | null = null;
    
    $('div[class*="gyFHrc"]').each((_, element) => {
      const label = $(element).find('div[class*="mfs7Fc"]').text().trim();
      const value = $(element).find('div[class*="P6K39c"]').text().trim();
      
      if (label.includes('P/E ratio') || label.includes('PE ratio')) {
        const peValue = parseFloat(value.replace(/[^\d.-]/g, ''));
        if (!isNaN(peValue)) {
          peRatio = peValue;
        }
      }
      
      if (label.includes('Earnings') || label.includes('EPS')) {
        latestEarnings = value;
      }
    });
    
    if (peRatio === null) {
      $('table tbody tr').each((_, row) => {
        const label = $(row).find('td').first().text().trim();
        const value = $(row).find('td').last().text().trim();
        
        if (label.includes('P/E') || label.includes('PE')) {
          const peValue = parseFloat(value.replace(/[^\d.-]/g, ''));
          if (!isNaN(peValue)) {
            peRatio = peValue;
          }
        }
      });
    }
    
    return {
      symbol,
      peRatio,
      latestEarnings
    };
    
  } catch (error) {
    console.error(`Error fetching Google Finance data for ${symbol}:`, error);
    return {
      symbol,
      peRatio: null,
      latestEarnings: null
    };
  }
}

function convertToGoogleSymbol(yahooSymbol: string): string {
  if (yahooSymbol.endsWith('.NS')) {
    return `NSE:${yahooSymbol.replace('.NS', '')}`;
  } else if (yahooSymbol.endsWith('.BO')) {
    return `BOM:${yahooSymbol.replace('.BO', '')}`;
  }
  return yahooSymbol;
}

export async function fetchMultipleGoogleFinanceData(
  symbols: string[]
): Promise<Map<string, GoogleFinanceData>> {
  const results = new Map<string, GoogleFinanceData>();
  
  const batchSize = 5;
  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
  
  for (let i = 0; i < symbols.length; i += batchSize) {
    const batch = symbols.slice(i, i + batchSize);
    
    const batchPromises = batch.map(async (symbol) => {
      const data = await fetchGoogleFinanceData(symbol);
      results.set(symbol, data);
    });
    
    await Promise.all(batchPromises);
    
    if (i + batchSize < symbols.length) {
      await delay(1000);
    }
  }
  
  return results;
}
