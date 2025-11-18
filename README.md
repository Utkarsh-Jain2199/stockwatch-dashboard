# StockWatch Dashboard

A full-stack real-time portfolio tracking application built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Node.js**. This dashboard fetches live stock market data from Yahoo Finance and Google Finance to provide investors with real-time insights into their portfolio performance.

## 🎨 Design Theme

**Premium Black & Yellow Theme** - A sleek, professional dark mode interface with striking yellow accents designed for optimal viewing experience and reduced eye strain during extended portfolio monitoring sessions. The high-contrast color scheme ensures excellent readability while maintaining a modern, sophisticated aesthetic.

## 🎯 Features

### Core Functionality
- **Real-Time Price Updates**: Automatically refreshes stock prices every 15 seconds
- **Comprehensive Portfolio Metrics**: Track investment value, present value, gains/losses, and percentage returns
- **Sector-Based Analysis**: Group stocks by sector with sector-level summaries
- **Financial Ratios**: Display P/E ratios and latest earnings information
- **Interactive Table**: Sortable columns with all essential portfolio data
- **Visual Indicators**: Color-coded gains (green) and losses (red)
- **Dual View Modes**: Switch between sector view and detailed table view

### Technical Highlights
- ✅ **TypeScript**: Full type safety across the application
- ✅ **Server-Side APIs**: Next.js API routes for data fetching
- ✅ **Intelligent Caching**: 15-second cache to reduce API calls and avoid rate limiting
- ✅ **Error Handling**: Graceful fallbacks and retry mechanisms
- ✅ **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- ✅ **Performance Optimized**: Memoization and efficient re-renders
- ✅ **Live Data Scraping**: Yahoo Finance for CMP, Google Finance for P/E ratios

## 🛠️ Technology Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **@tanstack/react-table** - Powerful table component with sorting

### Backend
- **Next.js API Routes** - Serverless backend functions
- **Axios** - HTTP client for API requests
- **Cheerio** - HTML parsing for web scraping
- **node-cache** - In-memory caching

## 📁 Project Structure

```
portfolio-dashboard/
├── app/
│   ├── api/
│   │   ├── portfolio/route.ts        # Main portfolio data endpoint
│   │   ├── stock-price/route.ts      # Yahoo Finance price fetching
│   │   └── stock-financials/route.ts # Google Finance financials
│   ├── dashboard/
│   │   └── page.tsx                   # Main dashboard page
│   └── page.tsx                       # Home page (redirects to dashboard)
├── components/
│   ├── PortfolioTable.tsx             # Interactive holdings table
│   ├── PortfolioSummary.tsx           # Summary cards with totals
│   ├── SectorView.tsx                 # Sector-grouped view
│   └── LoadingSpinner.tsx             # Loading & error states
├── data/
│   └── portfolio.ts                   # Sample portfolio data
├── services/
│   ├── yahooFinance.ts                # Yahoo Finance scraper
│   └── googleFinance.ts               # Google Finance scraper
├── types/
│   └── index.ts                       # TypeScript type definitions
├── utils/
│   ├── calculations.ts                # Portfolio calculation logic
│   └── cache.ts                       # Caching service
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.x or higher
- **npm** or **yarn** package manager

### Installation

1. **Navigate to the project directory**:
   ```powershell
   cd "c:\Users\utkar\Desktop\Utkarsh 2025\Company Projects\OctaByte\portfolio-dashboard"
   ```

2. **Install dependencies**:
   ```powershell
   npm install
   ```

3. **Run the development server**:
   ```powershell
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

The dashboard will automatically redirect to `/dashboard` where you'll see your portfolio with live data.

### Build for Production

```powershell
npm run build
npm start
```

## 📊 How It Works

### Data Flow

1. **Initial Load**:
   - Dashboard component mounts and fetches portfolio data from `/api/portfolio`
   - API route fetches all stock symbols from the sample portfolio
   - Parallel requests to Yahoo Finance (prices) and Google Finance (financials)
   - Data is processed, cached, and returned to the frontend

2. **Auto-Refresh Cycle** (Every 15 seconds):
   - Timer triggers a background refresh
   - Shows "Updating..." indicator
   - Fetches fresh data (uses cache if available within TTL)
   - Updates all components with new values
   - Recalculates gains/losses and percentages

3. **Caching Strategy**:
   - Price data: 15-second TTL (matches refresh interval)
   - Financial data: 60-second TTL (ratios change less frequently)
   - Portfolio data: 15-second TTL
   - Reduces API calls and prevents rate limiting

### API Endpoints

#### `GET /api/portfolio`
Returns complete portfolio with all calculations.

**Response**:
```json
{
  "success": true,
  "data": {
    "holdings": [...],
    "sectors": [...],
    "totalInvestment": 500000,
    "totalPresentValue": 550000,
    "totalGainLoss": 50000,
    "totalGainLossPercent": 10.0
  },
  "timestamp": "2025-11-18T10:30:00.000Z"
}
```

#### `GET /api/stock-price?symbol=HDFCBANK.NS`
Fetches current market price from Yahoo Finance.

#### `GET /api/stock-financials?symbol=HDFCBANK.NS`
Fetches P/E ratio and earnings from Google Finance.

## 📝 Customizing Your Portfolio

Edit `data/portfolio.ts` to add your own stocks:

```typescript
export const samplePortfolio: Stock[] = [
  {
    id: '1',
    particulars: 'Your Stock Name',
    purchasePrice: 1500.00,
    quantity: 100,
    exchange: 'NSE',
    sector: 'Technology',
    symbol: 'STOCKSYMBOL.NS'  // Use .NS for NSE, .BO for BSE
  },
  // Add more stocks...
];
```

## ⚠️ Important Considerations

### API Limitations

**Yahoo Finance & Google Finance**:
- Neither service has an official public API
- This project uses web scraping which may break if websites change structure
- Rate limiting may occur with too many requests
- Data accuracy is not guaranteed

**Solutions Implemented**:
- ✅ Caching to reduce API calls
- ✅ Batch processing with delays
- ✅ Error handling with fallbacks
- ✅ User-friendly error messages

### Alternative Approaches

For production use, consider these alternatives:

1. **yahoo-finance2** npm package (unofficial but maintained)
2. **Alpha Vantage API** (free tier available)
3. **Financial Modeling Prep API** (free tier available)
4. **IEX Cloud API** (requires API key)
5. **Polygon.io** (requires API key)

### Legal & Ethical Considerations

- Web scraping may violate Terms of Service
- Always check website's robots.txt and Terms of Use
- Consider rate limiting and respectful scraping practices
- For commercial use, obtain proper API access or licenses

## 🧪 Testing the Application

### Manual Testing Checklist

- [ ] Dashboard loads without errors
- [ ] Portfolio summary displays correct totals
- [ ] All stock data appears in the table
- [ ] Auto-refresh works (check "Updating..." indicator every 15s)
- [ ] Sector grouping works correctly
- [ ] Expand/collapse sectors functions properly
- [ ] View mode toggle (Sector ↔ Table) works
- [ ] Sorting columns works in table view
- [ ] Color coding: Green for gains, Red for losses
- [ ] Responsive layout on mobile devices
- [ ] Error handling: Stop dev server and check error display

### Development Tips

1. **Check Console**: Open browser DevTools to see API calls and cache hits
2. **Monitor Network**: Watch the Network tab to see data fetching
3. **Cache Testing**: Cache is logged in console ("Cache hit for...")
4. **Error Testing**: Modify stock symbols to invalid ones to test error handling

## 🎨 Customization

### Styling
All styling uses **Tailwind CSS**. Modify classes in components to customize:
- Colors: Change `bg-blue-600`, `text-green-600`, etc.
- Spacing: Adjust `p-4`, `m-8`, `space-y-4`, etc.
- Responsiveness: Use `md:`, `lg:` prefixes

### Refresh Interval
In `app/dashboard/page.tsx`, line 69:
```typescript
const intervalId = setInterval(() => {
  fetchPortfolio(true);
}, 15000); // Change to 30000 for 30 seconds
```

### Cache Duration
In `utils/cache.ts`, line 13:
```typescript
this.cache = new NodeCache({ 
  stdTTL: 15, // Change to desired seconds
  checkperiod: 20
});
```

## 🐛 Troubleshooting

### Common Issues

**Problem**: "Failed to fetch price for SYMBOL"
- **Solution**: Check if stock symbol is correct (use .NS for NSE, .BO for BSE)
- **Solution**: Yahoo Finance might be rate limiting - wait a few minutes

**Problem**: Dashboard shows "Loading..." indefinitely
- **Solution**: Check browser console for errors
- **Solution**: Ensure development server is running
- **Solution**: Clear cache and reload

**Problem**: P/E Ratio shows "N/A"
- **Solution**: Google Finance might not have data for this stock
- **Solution**: Scraping failed - check console logs
- **Solution**: Consider using alternative data sources

**Problem**: Build errors
- **Solution**: Delete `node_modules` and `.next` folders
- **Solution**: Run `npm install` again
- **Solution**: Check Node.js version (18+ required)

## 📚 Key Concepts Demonstrated

### Full-Stack Development
- Frontend-backend integration
- API design and implementation
- State management with React hooks
- TypeScript for type safety

### Asynchronous Programming
- Promise.all() for parallel requests
- async/await patterns
- Error handling in async code
- setInterval for periodic updates

### Performance Optimization
- Caching strategy
- Memoization with useMemo
- Efficient re-rendering
- Batch processing

### Data Transformation
- Raw API data to structured models
- Financial calculations
- Aggregation (sector summaries)
- Formatting for display

### UI/UX Best Practices
- Loading states
- Error handling
- Real-time feedback
- Responsive design
- Accessibility considerations

## 🎓 Interview Preparation

### Be Ready to Explain

1. **Why Next.js?**
   - Server-side rendering and API routes in one framework
   - File-based routing
   - Built-in optimization
   - Easy deployment

2. **Web Scraping Challenges**:
   - HTML structure changes
   - Rate limiting
   - Legal considerations
   - Error handling strategies

3. **State Management**:
   - When to use useState vs. useEffect
   - Cleanup functions in useEffect
   - Managing interval timers

4. **TypeScript Benefits**:
   - Type safety prevents runtime errors
   - Better IDE autocomplete
   - Self-documenting code
   - Easier refactoring

5. **Performance Considerations**:
   - Why caching is important
   - When to batch API requests
   - Optimizing re-renders
   - Memory management

## 📄 License

This project is for educational purposes only. Use responsibly and ensure compliance with data provider terms of service.

## 🤝 Contributing

This is a demonstration project for a case study. Feel free to fork and enhance with:
- Real API integrations
- User authentication
- Database persistence
- Portfolio management features
- Historical data charts
- Stock search and add functionality

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

---

## 💡 Challenges Faced & Solutions

### 1. **Web Scraping Reliability Issues**

**Challenge**: Yahoo Finance and Google Finance frequently returned "Header overflow" errors and inconsistent HTML structures, causing data fetching to fail.

**How I Overcame It**:
- Implemented robust error handling with try-catch blocks
- Added fallback mechanisms: if live price fetch fails, use the purchase price as fallback
- Created a caching layer (15-second TTL) to reduce API calls and avoid rate limiting
- Used batch processing with 1-second delays between batches to prevent overwhelming servers
- Added proper User-Agent headers to mimic browser requests

**Technical Implementation**:
```typescript
// Fallback strategy in portfolio route
try {
  const priceData = await fetchYahooFinancePrice(stock.symbol);
  // ... process data
} catch (error) {
  // Use purchase price as fallback
  const fallbackData = { cmp: stock.purchasePrice, ... };
}
```

### 2. **Real-Time Data Synchronization**

**Challenge**: Managing auto-refresh every 15 seconds without causing UI flickering, memory leaks, or performance degradation.

**How I Overcame It**:
- Implemented separate loading states: initial load vs. background refresh
- Used `useEffect` cleanup functions to properly clear intervals on component unmount
- Added an "Updating..." indicator instead of full-page reload
- Optimized with React's memoization to prevent unnecessary re-renders
- Ensured the refresh doesn't start until initial data is loaded

**Technical Implementation**:
```typescript
useEffect(() => {
  if (!portfolio) return; // Wait for initial data
  
  const intervalId = setInterval(() => {
    fetchPortfolio(true); // Background refresh
  }, 15000);
  
  return () => clearInterval(intervalId); // Cleanup
}, [portfolio]);
```

### 3. **TypeScript Type Safety Across Async Operations**

**Challenge**: Maintaining type safety while handling multiple async API calls, transformations, and potential null/undefined values.

**How I Overcame It**:
- Created comprehensive interfaces for all data structures (Stock, Portfolio, LiveStockData, etc.)
- Used TypeScript's strict null checking with proper null/undefined handling
- Implemented ApiResponse generic type for consistent API responses
- Added type guards and validation for external API data
- Leveraged TypeScript's discriminated unions for different states (loading, error, success)

**Technical Implementation**:
```typescript
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
}
```

### 4. **Complex Portfolio Calculations**

**Challenge**: Accurately calculating investment values, present values, gains/losses, portfolio percentages, and sector summaries while maintaining data consistency.

**How I Overcame It**:
- Broke down calculations into small, pure functions (calculateHolding, calculatePortfolio)
- Created a clear calculation pipeline: raw data → holdings → percentages → sectors → totals
- Used Array methods (map, reduce, filter) for efficient data transformations
- Implemented comprehensive currency and percentage formatting utilities
- Added unit-testable calculation functions with clear input/output contracts

**Technical Implementation**:
```typescript
// Pure, testable calculation function
export function calculateHolding(stock: Stock, liveData: LiveStockData): PortfolioHolding {
  const investment = stock.purchasePrice * stock.quantity;
  const presentValue = liveData.cmp * stock.quantity;
  const gainLoss = presentValue - investment;
  const gainLossPercent = (gainLoss / investment) * 100;
  // ... return complete holding with all metrics
}
```

### 5. **Performance Optimization with Large Data Sets**

**Challenge**: Ensuring smooth performance when dealing with multiple stock symbols, parallel API calls, and frequent re-renders.

**How I Overcame It**:
- Implemented intelligent caching with different TTLs (15s for prices, 60s for financials)
- Used `Promise.all()` for parallel data fetching instead of sequential
- Applied React's `useMemo` hook for expensive table column definitions
- Optimized re-render cycles by lifting state appropriately
- Added batch processing with delays to prevent server overload

**Performance Metrics Achieved**:
- Initial load: ~2-3 seconds for 10 stocks
- Cached refresh: <100ms
- Auto-refresh: Non-blocking background updates

### 6. **Responsive Design Across Devices**

**Challenge**: Creating a complex table with 11 columns that works seamlessly on mobile, tablet, and desktop screens.

**How I Overcame It**:
- Used Tailwind CSS utility classes for responsive breakpoints (md:, lg:)
- Implemented horizontal scrolling for table on mobile devices
- Created flexible grid layouts that adapt to screen size
- Tested thoroughly on different viewport sizes
- Used responsive font sizes and spacing for optimal readability

**Technical Implementation**:
```typescript
<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
  // Automatically adjusts from 1 column (mobile) to 4 columns (desktop)
</div>
```

### 7. **Sector-Based Grouping and Aggregation**

**Challenge**: Grouping stocks by sector, calculating sector-level summaries, and allowing expand/collapse functionality.

**How I Overcame It**:
- Used JavaScript's Map data structure for efficient grouping
- Created recursive calculation logic for sector summaries
- Implemented React state management for tracking expanded sectors (Set for O(1) lookups)
- Sorted sectors by investment amount for better UX
- Reused the PortfolioTable component within sector details (DRY principle)

**Technical Implementation**:
```typescript
const [expandedSectors, setExpandedSectors] = useState<Set<string>>(new Set());

const toggleSector = (sectorName: string) => {
  const newExpanded = new Set(expandedSectors);
  newExpanded.has(sectorName) 
    ? newExpanded.delete(sectorName) 
    : newExpanded.add(sectorName);
  setExpandedSectors(newExpanded);
};
```

### 8. **Error Handling and User Feedback**

**Challenge**: Providing meaningful error messages and graceful degradation when APIs fail or return invalid data.

**How I Overcame It**:
- Created dedicated error display components with retry functionality
- Implemented multiple error boundaries at different levels
- Added detailed console logging for debugging
- Provided fallback data when external APIs fail
- Showed user-friendly messages instead of technical errors

**User Experience**:
- Loading state: Spinner with descriptive text
- Error state: Clear message with retry button
- Updating state: Non-intrusive indicator
- Success state: Smooth data transitions

### 9. **Deployment and Build Configuration**

**Challenge**: Ensuring the Next.js application builds correctly with all TypeScript types, API routes, and dependencies properly configured.

**How I Overcame It**:
- Configured TypeScript strict mode for maximum type safety
- Set up proper ESLint rules for code quality
- Ensured all dependencies are production-ready
- Tested build process locally before deployment
- Created comprehensive README with setup instructions

**Commands Used**:
```bash
npm run build  # Verify production build
npm run lint   # Check code quality
npm run dev    # Local development
```

### 10. **Code Maintainability and Scalability**

**Challenge**: Writing clean, maintainable code that could be easily extended with new features or modified by other developers.

**How I Overcame It**:
- Followed React best practices (component composition, hooks, etc.)
- Organized code into logical directories (components, services, utils, types)
- Removed all unnecessary comments after development to keep code clean
- Used meaningful variable and function names (self-documenting code)
- Implemented separation of concerns (data fetching, calculations, UI)
- Created reusable utility functions and components

**Project Structure Benefits**:
- Easy to add new stock symbols
- Simple to integrate real APIs
- Straightforward to add new features (charts, alerts, etc.)
- Clear separation between frontend and backend logic

---

### Key Takeaways

Through building this project, I learned:
- **Web scraping is unreliable** - Always have fallback strategies and consider proper APIs for production
- **Caching is crucial** - Reduces API calls, improves performance, prevents rate limiting
- **Type safety matters** - TypeScript caught numerous potential runtime errors during development
- **User experience first** - Loading states, error handling, and smooth transitions are essential
- **Performance optimization** - Parallel requests, memoization, and efficient re-renders make a huge difference
- **Clean architecture** - Well-organized code is easier to debug, test, and extend

---
