// Mock asset data
export const MOCK_ASSETS = [
  // Equities - ETFs
  {
    id: "etf-1",
    name: "Vanguard Total Stock Market ETF",
    ticker: "VTI",
    exchange: "NYSE",
    category: "Equities",
    instrument: "ETF",
    returnRate: "+12.45%",
  },
  {
    id: "etf-2",
    name: "SPDR S&P 500 ETF Trust",
    ticker: "SPY",
    exchange: "NYSE",
    category: "Equities",
    instrument: "ETF",
    returnRate: "+11.80%",
  },
  {
    id: "etf-3",
    name: "Invesco QQQ Trust",
    ticker: "QQQ",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "ETF",
    returnRate: "+18.25%",
  },
  {
    id: "etf-4",
    name: "iShares Russell 2000 ETF",
    ticker: "IWM",
    exchange: "NYSE",
    category: "Equities",
    instrument: "ETF",
    returnRate: "+8.90%",
  },

  // Equities - Direct Stock
  {
    id: "stock-1",
    name: "Apple Inc.",
    ticker: "AAPL",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "Direct stock",
    returnRate: "+45.30%",
  },
  {
    id: "stock-2",
    name: "Microsoft Corporation",
    ticker: "MSFT",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "Direct stock",
    returnRate: "+38.75%",
  },
  {
    id: "stock-3",
    name: "Amazon.com Inc.",
    ticker: "AMZN",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "Direct stock",
    returnRate: "+22.15%",
  },
  {
    id: "stock-4",
    name: "Tesla Inc.",
    ticker: "TSLA",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "Direct stock",
    returnRate: "+95.60%",
  },
  {
    id: "stock-5",
    name: "Alphabet Inc.",
    ticker: "GOOGL",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "Direct stock",
    returnRate: "+28.40%",
  },

  // Equities - Mutual Fund
  {
    id: "mf-eq-1",
    name: "Fidelity Contrafund",
    ticker: "FCNTX",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "Mutual Fund",
    returnRate: "+13.25%",
  },
  {
    id: "mf-eq-2",
    name: "Vanguard 500 Index Fund",
    ticker: "VFIAX",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "Mutual Fund",
    returnRate: "+11.95%",
  },
  {
    id: "mf-eq-3",
    name: "T. Rowe Price Growth Stock Fund",
    ticker: "PRGFX",
    exchange: "NASDAQ",
    category: "Equities",
    instrument: "Mutual Fund",
    returnRate: "+15.60%",
  },

  // Bonds - ETFs
  {
    id: "bond-etf-1",
    name: "iShares Core U.S. Aggregate Bond ETF",
    ticker: "AGG",
    exchange: "NYSE",
    category: "Bonds",
    instrument: "ETF",
    returnRate: "+4.65%",
  },
  {
    id: "bond-etf-2",
    name: "Vanguard Total Bond Market ETF",
    ticker: "BND",
    exchange: "NYSE",
    category: "Bonds",
    instrument: "ETF",
    returnRate: "+4.20%",
  },
  {
    id: "bond-etf-3",
    name: "iShares iBoxx Investment Grade Bond ETF",
    ticker: "LQD",
    exchange: "NYSE",
    category: "Bonds",
    instrument: "ETF",
    returnRate: "+5.35%",
  },
  {
    id: "bond-etf-4",
    name: "SPDR Bloomberg High Yield Bond ETF",
    ticker: "JNK",
    exchange: "NYSE",
    category: "Bonds",
    instrument: "ETF",
    returnRate: "+7.80%",
  },

  // Bonds - Mutual Fund
  {
    id: "bond-mf-1",
    name: "PIMCO Total Return Fund",
    ticker: "PTTAX",
    exchange: "NASDAQ",
    category: "Bonds",
    instrument: "Mutual Fund",
    returnRate: "+5.15%",
  },
  {
    id: "bond-mf-2",
    name: "Vanguard Total Bond Market Index Fund",
    ticker: "VBTLX",
    exchange: "NASDAQ",
    category: "Bonds",
    instrument: "Mutual Fund",
    returnRate: "+4.35%",
  },
  {
    id: "bond-mf-3",
    name: "Fidelity U.S. Bond Index Fund",
    ticker: "FXNAX",
    exchange: "NASDAQ",
    category: "Bonds",
    instrument: "Mutual Fund",
    returnRate: "+4.71%",
  },
];

export const ASSET_FILTER_HIERARCHY = {
  Equities: {
    instrument: ["ETF", "Direct stock", "Mutual Fund"],
  },
  Bonds: {
    instrument: ["ETF", "Mutual Fund"],
  },
};

export const mockAPI = {
  async fetchAssets(filters = {}) {
    // Simulate network latency (300-600ms)
    const delay = 300 + Math.random() * 300;
    await new Promise((resolve) => setTimeout(resolve, delay));

    let filteredAssets = [...MOCK_ASSETS];

    // Apply category filter
    if (filters.category) {
      filteredAssets = filteredAssets.filter(
        (asset) => asset.category === filters.category,
      );
    }

    // Apply instrument filters
    if (filters.instruments && filters.instruments.length > 0) {
      filteredAssets = filteredAssets.filter((asset) =>
        filters.instruments.includes(asset.instrument),
      );
    }

    // Apply search query
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredAssets = filteredAssets.filter(
        (asset) =>
          asset.name.toLowerCase().includes(searchLower) ||
          asset.ticker.toLowerCase().includes(searchLower),
      );
    }

    return filteredAssets;
  },
};
