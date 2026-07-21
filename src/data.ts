import { Asset } from "./types";

export const ALL_ASSETS: Asset[] = [
  // --- INDICES ---
  {
    symbol: "SPX",
    name: "S&P 500 Index",
    lastPrice: "5841.48",
    chg: "-0.12%",
    category: "Indices",
    region: "North America",
    marketStatus: "Closed",
    logoText: "500",
    logoColor: "bg-red-500",
    sparkline: [5860, 5830, 5855, 5820, 5845, 5830, 5850, 5838, 5841.48]
  },
  {
    symbol: "NDX",
    name: "Nasdaq 100",
    lastPrice: "20387.23",
    chg: "+0.45%",
    category: "Indices",
    region: "North America",
    marketStatus: "Closed",
    logoText: "100",
    logoColor: "bg-blue-600",
    sparkline: [20100, 20180, 20120, 20250, 20290, 20310, 20300, 20350, 20387.23]
  },
  {
    symbol: "DJI",
    name: "Dow 30",
    lastPrice: "42924.89",
    chg: "-0.08%",
    category: "Indices",
    region: "North America",
    marketStatus: "Closed",
    logoText: "30",
    logoColor: "bg-blue-800",
    sparkline: [43050, 42980, 43010, 42910, 42950, 42890, 42960, 42910, 42924.89]
  },
  {
    symbol: "RTY",
    name: "Russell 2000",
    lastPrice: "2239.12",
    chg: "+1.22%",
    category: "Indices",
    region: "North America",
    marketStatus: "Closed",
    logoText: "2K",
    logoColor: "bg-slate-600",
    sparkline: [2190, 2210, 2200, 2225, 2220, 2235, 2225, 2230, 2239.12]
  },
  {
    symbol: "NI225",
    name: "Nikkei 225",
    lastPrice: "38411.96",
    chg: "-1.39%",
    category: "World stocks",
    region: "Asia-Pacific",
    marketStatus: "Closed",
    countryFlag: "🇯🇵",
    sparkline: [39000, 38850, 38900, 38620, 38750, 38510, 38600, 38380, 38411.96]
  },
  {
    symbol: "UKX",
    name: "FTSE 100",
    lastPrice: "8306.54",
    chg: "+0.48%",
    category: "World stocks",
    region: "Europe",
    marketStatus: "Closed",
    countryFlag: "🇬🇧",
    sparkline: [8250, 8270, 8260, 8290, 8285, 8310, 8295, 8300, 8306.54]
  },
  {
    symbol: "DAX",
    name: "DAX Index",
    lastPrice: "19461.19",
    chg: "-0.11%",
    category: "World stocks",
    region: "Europe",
    marketStatus: "Closed",
    countryFlag: "🇩🇪",
    sparkline: [19500, 19480, 19520, 19440, 19490, 19450, 19480, 19455, 19461.19]
  },
  {
    symbol: "PX1",
    name: "CAC 40",
    lastPrice: "7503.27",
    chg: "-0.13%",
    category: "World stocks",
    region: "Europe",
    marketStatus: "Closed",
    countryFlag: "🇫🇷",
    sparkline: [7530, 7510, 7525, 7490, 7515, 7480, 7510, 7495, 7503.27]
  },

  // --- US STOCKS ---
  {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    lastPrice: "143.71",
    chg: "+4.12%",
    category: "US stocks",
    marketCap: "3.52T",
    logoText: "NV",
    logoColor: "bg-emerald-600",
    sparkline: [137, 139, 138, 141, 140, 143, 142, 144, 143.71]
  },
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    lastPrice: "231.41",
    chg: "-0.82%",
    category: "US stocks",
    marketCap: "3.48T",
    logoText: "AP",
    logoColor: "bg-zinc-800",
    sparkline: [234, 233, 235, 232, 233, 231, 232, 230, 231.41]
  },
  {
    symbol: "AMZN",
    name: "Amazon.com, Inc.",
    lastPrice: "188.99",
    chg: "+0.53%",
    category: "US stocks",
    marketCap: "1.98T",
    logoText: "AZ",
    logoColor: "bg-amber-500",
    sparkline: [187, 188, 187, 189, 188, 189, 188, 190, 188.99]
  },
  {
    symbol: "TSLA",
    name: "Tesla, Inc.",
    lastPrice: "218.85",
    chg: "-2.11%",
    category: "US stocks",
    marketCap: "698.4B",
    logoText: "TS",
    logoColor: "bg-red-600",
    sparkline: [225, 222, 224, 219, 221, 217, 220, 216, 218.85]
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corp.",
    lastPrice: "416.32",
    chg: "+0.28%",
    category: "US stocks",
    marketCap: "3.10T",
    logoText: "MS",
    logoColor: "bg-blue-500",
    sparkline: [414, 415, 413, 417, 415, 418, 416, 417, 416.32]
  },
  {
    symbol: "META",
    name: "Meta Platforms, Inc.",
    lastPrice: "563.15",
    chg: "-1.45%",
    category: "US stocks",
    marketCap: "1.42T",
    logoText: "ME",
    logoColor: "bg-blue-700",
    sparkline: [572, 568, 571, 563, 566, 560, 565, 561, 563.15]
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    lastPrice: "168.24",
    chg: "+0.88%",
    category: "US stocks",
    marketCap: "2.11T",
    logoText: "GO",
    logoColor: "bg-red-500",
    sparkline: [166, 167, 166, 169, 168, 167, 169, 167, 168.24]
  },

  // --- CRYPTO ---
  {
    symbol: "BTC",
    name: "Bitcoin",
    lastPrice: "94,320.50",
    chg: "+2.65%",
    category: "Crypto",
    marketCap: "1.85T",
    logoText: "₿",
    logoColor: "bg-amber-500",
    sparkline: [91500, 92200, 91800, 93100, 92700, 93900, 93400, 94100, 94320.50]
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    lastPrice: "3,114.80",
    chg: "+1.18%",
    category: "Crypto",
    marketCap: "374.2B",
    logoText: "Ξ",
    logoColor: "bg-indigo-600",
    sparkline: [3050, 3090, 3070, 3120, 3100, 3140, 3110, 3130, 3114.80]
  },
  {
    symbol: "SOL",
    name: "Solana",
    lastPrice: "182.44",
    chg: "+4.92%",
    category: "Crypto",
    marketCap: "85.1B",
    logoText: "S",
    logoColor: "bg-purple-600",
    sparkline: [172, 175, 174, 179, 178, 183, 181, 184, 182.44]
  },
  {
    symbol: "XRP",
    name: "Ripple",
    lastPrice: "1.14",
    chg: "-0.92%",
    category: "Crypto",
    marketCap: "65.3B",
    logoText: "X",
    logoColor: "bg-sky-500",
    sparkline: [1.16, 1.15, 1.17, 1.13, 1.15, 1.12, 1.14, 1.13, 1.14]
  },
  {
    symbol: "DOGE",
    name: "Dogecoin",
    lastPrice: "0.385",
    chg: "-2.45%",
    category: "Crypto",
    marketCap: "56.1B",
    logoText: "Ð",
    logoColor: "bg-yellow-600",
    sparkline: [0.398, 0.392, 0.395, 0.381, 0.388, 0.375, 0.386, 0.381, 0.385]
  },

  // --- FUTURES ---
  {
    symbol: "GC1!",
    name: "Gold Futures",
    lastPrice: "2,642.80",
    chg: "+0.54%",
    category: "Futures",
    logoText: "AU",
    logoColor: "bg-amber-400",
    sparkline: [2620, 2635, 2628, 2640, 2635, 2645, 2638, 2641, 2642.80]
  },
  {
    symbol: "CL1!",
    name: "Crude Oil WTI",
    lastPrice: "68.42",
    chg: "-1.15%",
    category: "Futures",
    logoText: "OIL",
    logoColor: "bg-zinc-700",
    sparkline: [69.5, 69.1, 69.3, 68.2, 68.8, 68.0, 68.5, 68.2, 68.42]
  },
  {
    symbol: "SI1!",
    name: "Silver Futures",
    lastPrice: "30.85",
    chg: "+0.28%",
    category: "Futures",
    logoText: "AG",
    logoColor: "bg-gray-400",
    sparkline: [30.6, 30.7, 30.65, 30.9, 30.8, 31.0, 30.75, 30.82, 30.85]
  },
  {
    symbol: "NG1!",
    name: "Natural Gas",
    lastPrice: "2.842",
    chg: "-3.14%",
    category: "Futures",
    logoText: "GAS",
    logoColor: "bg-teal-700",
    sparkline: [2.95, 2.91, 2.93, 2.81, 2.88, 2.78, 2.85, 2.82, 2.842]
  },

  // --- FOREX ---
  {
    symbol: "EURUSD",
    name: "EUR / USD",
    lastPrice: "1.0842",
    chg: "+0.15%",
    category: "Forex",
    countryFlag: "🇪🇺",
    sparkline: [1.082, 1.083, 1.0825, 1.084, 1.0835, 1.085, 1.084, 1.0845, 1.0842]
  },
  {
    symbol: "GBPUSD",
    name: "GBP / USD",
    lastPrice: "1.2685",
    chg: "+0.32%",
    category: "Forex",
    countryFlag: "🇬🇧",
    sparkline: [1.263, 1.265, 1.264, 1.267, 1.266, 1.270, 1.268, 1.269, 1.2685]
  },
  {
    symbol: "USDJPY",
    name: "USD / JPY",
    lastPrice: "149.32",
    chg: "-0.45%",
    category: "Forex",
    countryFlag: "🇯🇵",
    sparkline: [150.2, 149.8, 150.0, 149.3, 149.6, 149.0, 149.5, 149.1, 149.32]
  },
  {
    symbol: "AUDUSD",
    name: "AUD / USD",
    lastPrice: "0.6514",
    chg: "-0.28%",
    category: "Forex",
    countryFlag: "🇦🇺",
    sparkline: [0.654, 0.653, 0.655, 0.651, 0.652, 0.650, 0.652, 0.651, 0.6514]
  },

  // --- BONDS ---
  {
    symbol: "US10Y",
    name: "US 10-Year Treasury Yield",
    lastPrice: "4.2140%",
    chg: "-1.05%",
    category: "Bonds",
    logoText: "10Y",
    logoColor: "bg-indigo-800",
    sparkline: [4.26, 4.24, 4.25, 4.22, 4.23, 4.20, 4.22, 4.21, 4.214]
  },
  {
    symbol: "US02Y",
    name: "US 2-Year Treasury Yield",
    lastPrice: "4.1120%",
    chg: "-0.88%",
    category: "Bonds",
    logoText: "02Y",
    logoColor: "bg-indigo-700",
    sparkline: [4.15, 4.14, 4.15, 4.12, 4.13, 4.10, 4.12, 4.11, 4.112]
  },
  {
    symbol: "DE10Y",
    name: "Germany 10Y Bund Yield",
    lastPrice: "2.2850%",
    chg: "+0.45%",
    category: "Bonds",
    countryFlag: "🇩🇪",
    sparkline: [2.27, 2.28, 2.275, 2.29, 2.28, 2.30, 2.28, 2.29, 2.285]
  },

  // --- ETFS ---
  {
    symbol: "SPY",
    name: "SPDR S&P 500 ETF Trust",
    lastPrice: "582.40",
    chg: "-0.11%",
    category: "ETFs",
    logoText: "SP",
    logoColor: "bg-red-500",
    sparkline: [584, 581, 583, 580, 582, 581, 583, 582, 582.40]
  },
  {
    symbol: "QQQ",
    name: "Invesco QQQ Trust Series 1",
    lastPrice: "492.15",
    chg: "+0.48%",
    category: "ETFs",
    logoText: "QQ",
    logoColor: "bg-blue-600",
    sparkline: [486, 488, 487, 490, 489, 491, 490, 492, 492.15]
  },
  {
    symbol: "IWM",
    name: "iShares Russell 2000 ETF",
    lastPrice: "221.80",
    chg: "+1.25%",
    category: "ETFs",
    logoText: "IW",
    logoColor: "bg-slate-600",
    sparkline: [217, 219, 218, 221, 220, 222, 221, 222, 221.80]
  },

  // --- ECONOMY ---
  {
    symbol: "US_GDP",
    name: "US Real GDP Growth (QoQ)",
    lastPrice: "2.80%",
    chg: "+0.10%",
    category: "Economy",
    logoText: "GDP",
    logoColor: "bg-purple-800",
    sparkline: [2.4, 2.5, 2.5, 2.6, 2.6, 2.7, 2.7, 2.8, 2.80]
  },
  {
    symbol: "US_CPI",
    name: "US Inflation Rate (YoY)",
    lastPrice: "2.40%",
    chg: "-0.10%",
    category: "Economy",
    logoText: "CPI",
    logoColor: "bg-teal-800",
    sparkline: [2.9, 2.7, 2.6, 2.5, 2.5, 2.4, 2.4, 2.4, 2.40]
  },
  {
    symbol: "FED_RATE",
    name: "Federal Funds Target Rate",
    lastPrice: "4.75%",
    chg: "-0.25%",
    category: "Economy",
    logoText: "FED",
    logoColor: "bg-rose-800",
    sparkline: [5.5, 5.5, 5.25, 5.25, 5.0, 5.0, 4.75, 4.75, 4.75]
  }
];

export const COMMUNITY_TRENDS = [
  { symbol: "ZYBT", name: "Zhengye Biotech", last: "2.41", chg: "+142.11%", cap: "124.5M", initial: "ZY" },
  { symbol: "IREN", name: "IREN Limited", last: "8.92", chg: "-1.24%", cap: "1.8B", initial: "IR" },
  { symbol: "MSTR", name: "MicroStrategy Inc", last: "224.11", chg: "+5.82%", cap: "44.2B", initial: "MS" },
  { symbol: "AMC", name: "AMC Entertainment", last: "4.18", chg: "-0.95%", cap: "1.5B", initial: "AM" },
  { symbol: "ACHR", name: "Archer Aviation", last: "3.45", chg: "+12.44%", cap: "942M", initial: "AC" }
];

export const HIGHEST_VOLUME = [
  { symbol: "TSLA", name: "Tesla, Inc.", last: "218.85", chg: "-2.11%", cap: "698.4B", initial: "TS" },
  { symbol: "NVDA", name: "NVIDIA Corporation", last: "143.71", chg: "+4.12%", cap: "3.52T", initial: "NV" },
  { symbol: "AMD", name: "Advanced Micro Devices", last: "154.20", chg: "+2.41%", cap: "249.5B", initial: "AD" },
  { symbol: "AAPL", name: "Apple Inc.", last: "231.41", chg: "-0.82%", cap: "3.48T", initial: "AP" },
  { symbol: "PLTR", name: "Palantir Technologies", last: "65.40", chg: "+6.82%", cap: "146.2B", initial: "PL" }
];

export const MOST_VOLATILE = [
  { symbol: "MARA", name: "MARA Holdings, Inc.", last: "22.40", chg: "+14.85%", cap: "6.2B", initial: "MA" },
  { symbol: "COIN", name: "Coinbase Global, Inc.", last: "284.50", chg: "+8.92%", cap: "71.4B", initial: "CO" },
  { symbol: "SOXL", name: "Direxion Daily Semi 3X", last: "32.15", chg: "+11.45%", cap: "9.5B", initial: "SO" },
  { symbol: "DJT", name: "Trump Media & Tech Group", last: "34.80", chg: "-12.41%", cap: "7.1B", initial: "DJ" },
  { symbol: "GME", name: "GameStop Corp.", last: "19.85", chg: "-6.92%", cap: "8.5B", initial: "GM" }
];

export const TOP_GAINERS = [
  { symbol: "ZYBT", name: "Zhengye Biotech", last: "2.41", chg: "+142.11%", cap: "124.5M", initial: "ZY" },
  { symbol: "MARA", name: "MARA Holdings, Inc.", last: "22.40", chg: "+14.85%", cap: "6.2B", initial: "MA" },
  { symbol: "ACHR", name: "Archer Aviation", last: "3.45", chg: "+12.44%", cap: "942M", initial: "AC" },
  { symbol: "PLTR", name: "Palantir Technologies", last: "65.40", chg: "+6.82%", cap: "146.2B", initial: "PL" },
  { symbol: "MSTR", name: "MicroStrategy Inc", last: "224.11", chg: "+5.82%", cap: "44.2B", initial: "MS" }
];

export const TOP_LOSERS = [
  { symbol: "DJT", name: "Trump Media & Tech Group", last: "34.80", chg: "-12.41%", cap: "7.1B", initial: "DJ" },
  { symbol: "GME", name: "GameStop Corp.", last: "19.85", chg: "-6.92%", cap: "8.5B", initial: "GM" },
  { symbol: "TSLA", name: "Tesla, Inc.", last: "218.85", chg: "-2.11%", cap: "698.4B", initial: "TS" },
  { symbol: "IREN", name: "IREN Limited", last: "8.92", chg: "-1.24%", cap: "1.8B", initial: "IR" },
  { symbol: "AAPL", name: "Apple Inc.", last: "231.41", chg: "-0.82%", cap: "3.48T", initial: "AP" }
];
