import React, { useState, useEffect, useMemo } from "react";
import { ALL_ASSETS, COMMUNITY_TRENDS, HIGHEST_VOLUME, MOST_VOLATILE, TOP_GAINERS, TOP_LOSERS } from "./data";
import { Asset } from "./types";
import Sparkline from "./components/Sparkline";
import SearchBox from "./components/SearchBox";
import AssetDetailModal from "./components/AssetDetailModal";
import { 
  TrendingUp, 
  TrendingDown, 
  ChevronRight, 
  ChevronLeft, 
  PlusCircle, 
  CheckCircle, 
  Star, 
  Sparkles, 
  Globe, 
  Coins, 
  Briefcase, 
  Layers, 
  Languages, 
  User, 
  Tv, 
  RefreshCw,
  Search,
  BookOpen,
  DollarSign,
  X
} from "lucide-react";

export default function App() {
  const [assets, setAssets] = useState<Asset[]>(ALL_ASSETS);
  const [selectedCategory, setSelectedCategory] = useState<Asset["category"] | "All">("All");
  
  // Custom watchlist state (persists to localStorage for durable UX)
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("tradingview_watchlist");
      return saved ? JSON.parse(saved) : ["AAPL", "BTC", "SPX"];
    } catch {
      return ["AAPL", "BTC", "SPX"];
    }
  });

  // Active sub-tab in US stocks pane
  const [activeUsTab, setActiveUsTab] = useState<"Community trends" | "Highest volume" | "Most volatile" | "Gainers" | "Losers">("Community trends");
  
  // Modal tracking
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  // Live ticking flash trackers
  const [flashStates, setFlashStates] = useState<Record<string, "up" | "down" | null>>({});

  // Indices card pager index
  const [cardStartIndex, setCardStartIndex] = useState(0);

  // Save watchlist to storage
  useEffect(() => {
    localStorage.setItem("tradingview_watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  // Live Market Price Simulator
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick 2 random assets to fluctuate
      const randomCount = 2;
      const updatedFlash: Record<string, "up" | "down"> = {};
      
      setAssets(prevAssets => {
        const nextAssets = [...prevAssets];
        for (let i = 0; i < randomCount; i++) {
          const randomIndex = Math.floor(Math.random() * nextAssets.length);
          const target = nextAssets[randomIndex];
          
          // Don't fluctuate economy values too heavily
          const isEconomy = target.category === "Economy";
          const multiplier = isEconomy ? 0.002 : 0.004;
          
          const changePercent = (Math.random() - 0.48) * multiplier; // slightly biased towards green
          const isUp = changePercent >= 0;
          
          const cleanedPrice = parseFloat(target.lastPrice.replace(/,/g, ""));
          if (isNaN(cleanedPrice)) continue;

          const newPriceNum = cleanedPrice * (1 + changePercent);
          
          // Format based on value density
          let formattedPrice = "";
          if (newPriceNum > 1000) {
            formattedPrice = newPriceNum.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          } else if (newPriceNum > 1) {
            formattedPrice = newPriceNum.toFixed(2);
          } else {
            formattedPrice = newPriceNum.toFixed(4);
          }

          // Format change representation
          const originalChgNum = parseFloat(target.chg.replace(/%/g, ""));
          const nextChgNum = originalChgNum + (changePercent * 100);
          const formattedChg = `${nextChgNum >= 0 ? "+" : ""}${nextChgNum.toFixed(2)}%`;

          // Update sparkline points by sliding new values
          const updatedSpark = [...target.sparkline.slice(1), newPriceNum];

          nextAssets[randomIndex] = {
            ...target,
            lastPrice: formattedPrice,
            chg: formattedChg,
            sparkline: updatedSpark
          };

          updatedFlash[target.symbol] = isUp ? "up" : "down";
        }
        return nextAssets;
      });

      // Flash cells green/red
      setFlashStates(prev => ({ ...prev, ...updatedFlash }));

      // Clear flashes after 1.2s
      setTimeout(() => {
        setFlashStates(prev => {
          const next = { ...prev };
          Object.keys(updatedFlash).forEach(symbol => {
            next[symbol] = null;
          });
          return next;
        });
      }, 1200);

    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // Filtered Assets for indices grid & bottom master table
  const displayAssets = useMemo(() => {
    if (selectedCategory === "All") {
      return assets;
    }
    return assets.filter(a => a.category === selectedCategory);
  }, [assets, selectedCategory]);

  // Watchlist asset list hydrated with actual live values
  const watchlistAssets = useMemo(() => {
    return assets.filter(a => watchlist.includes(a.symbol));
  }, [assets, watchlist]);

  // List of tabs available
  const categories: (Asset["category"] | "All")[] = [
    "All",
    "Indices",
    "US stocks",
    "World stocks",
    "Crypto",
    "Futures",
    "Forex",
    "Bonds",
    "ETFs",
    "Economy"
  ];

  // Map US stocks sidebar sub-tab selection to correct dataset
  const activeUsDataList = useMemo(() => {
    switch (activeUsTab) {
      case "Community trends":
        return COMMUNITY_TRENDS;
      case "Highest volume":
        return HIGHEST_VOLUME;
      case "Most volatile":
        return MOST_VOLATILE;
      case "Gainers":
        return TOP_GAINERS;
      case "Losers":
        return TOP_LOSERS;
    }
  }, [activeUsTab]);

  // Add/Remove from Watchlist
  const handleToggleWatchlist = (symbol: string) => {
    setWatchlist(prev => {
      if (prev.includes(symbol)) {
        return prev.filter(s => s !== symbol);
      } else {
        return [...prev, symbol];
      }
    });
  };

  // Safe Index cycling for bento cards
  const handleNextCard = () => {
    if (cardStartIndex + 4 < displayAssets.length) {
      setCardStartIndex(prev => prev + 1);
    }
  };

  const handlePrevCard = () => {
    if (cardStartIndex > 0) {
      setCardStartIndex(prev => prev - 1);
    }
  };

  // Dynamic reset of pager index on filter switch
  useEffect(() => {
    setCardStartIndex(0);
  }, [selectedCategory]);

  return (
    <div className="bg-[#faf8ff] text-[#191b24] min-h-screen flex flex-col font-sans selection:bg-primary/10">
      
      {/* TopNavBar */}
      <header className="flex justify-between items-center w-full px-6 h-16 sticky top-0 z-40 bg-white border-b border-border-subtle shadow-xs">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <div 
            onClick={() => setSelectedCategory("All")}
            className="text-2xl font-black tracking-tighter text-[#0049db] hover:opacity-90 cursor-pointer flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-primary text-3xl">trending_up</span>
            TradingView
          </div>
          
          {/* Autocomplete Ticker Search */}
          <div className="hidden lg:flex items-center">
            <SearchBox assets={assets} onSelectAsset={(asset) => setSelectedAsset(asset)} />
          </div>
        </div>

        {/* Main Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); setSelectedCategory("All"); }}
            className={`text-xs font-black uppercase tracking-wider transition-colors ${
              selectedCategory === "All" ? "text-primary border-b-2 border-primary pb-1" : "text-text-muted hover:text-primary"
            }`}
          >
            Markets
          </a>
          <a href="#" className="text-xs font-bold uppercase tracking-wider text-text-muted hover:text-primary transition-colors">Products</a>
          <a href="#" className="text-xs font-bold uppercase tracking-wider text-text-muted hover:text-primary transition-colors">Community</a>
          <a href="#" className="text-xs font-bold uppercase tracking-wider text-text-muted hover:text-primary transition-colors">Brokers</a>
          <a href="#" className="text-xs font-bold uppercase tracking-wider text-text-muted hover:text-primary transition-colors">More</a>
        </nav>

        {/* Action icons & Account widget */}
        <div className="flex items-center gap-5">
          <button className="hidden sm:flex items-center gap-1.5 text-xs font-extrabold text-[#191b24] hover:text-primary transition-colors">
            <Languages className="w-4 h-4 text-outline" />
            <span>EN</span>
          </button>
          
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-text-muted hover:bg-slate-200 transition-colors cursor-pointer border border-border-subtle" title="User Account">
            <User className="w-4 h-4" />
          </div>

          <button 
            onClick={() => alert("Welcome to TradingView Dashboard! Search for tickers (e.g., NVDA, BTC) to use the real-time Gemini AI Technical Analyst.")}
            className="bg-primary-container text-white px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-primary transition-all shadow-md active:scale-95"
          >
            Get started
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10">
        
        {/* Hero title & Categories slider section */}
        <section className="text-center mb-12">
          <h1 className="text-5xl font-black tracking-tight text-[#191b24] mb-8 flex items-center justify-center gap-3">
            Markets, everywhere
            <span className="material-symbols-outlined text-4xl text-[#6A6D78] hover:text-primary cursor-pointer transition-transform duration-300 hover:translate-y-1">
              expand_more
            </span>
          </h1>

          {/* Interactive Categories/Markets Filter Tabs */}
          <div className="flex items-center justify-center">
            <div className="inline-flex bg-[#F0F3FA] p-1.5 rounded-full border border-border-subtle overflow-x-auto max-w-full hide-scrollbar gap-1 shadow-inner">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-extrabold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-[#191b24] text-white shadow-md scale-105"
                      : "text-text-muted hover:text-[#191b24] hover:bg-slate-200"
                  }`}
                >
                  {cat === "All" ? "All assets" : cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Grid Top Indices Section */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black tracking-tight text-[#191b24] flex items-center gap-1.5 group cursor-pointer hover:text-primary transition-colors">
              Featured {selectedCategory === "All" ? "Indices" : selectedCategory}
              <ChevronRight className="w-6 h-6 text-outline group-hover:text-primary transition-colors" />
            </h2>
            
            {/* Paging buttons for featured cards if there are many */}
            {displayAssets.length > 4 && (
              <div className="flex gap-2">
                <button 
                  onClick={handlePrevCard}
                  disabled={cardStartIndex === 0}
                  className="p-2 border border-border-subtle rounded-xl hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleNextCard}
                  disabled={cardStartIndex + 4 >= displayAssets.length}
                  className="p-2 border border-border-subtle rounded-xl hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Grid Cards Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayAssets.slice(cardStartIndex, cardStartIndex + 4).map((asset) => {
              const isPositive = !asset.chg.startsWith("-");
              const isFlashed = flashStates[asset.symbol];

              return (
                <div 
                  key={asset.symbol}
                  onClick={() => setSelectedAsset(asset)}
                  className={`bg-white border border-border-subtle p-5 rounded-2xl hover:border-primary cursor-pointer transition-all hover:shadow-lg group flex flex-col justify-between h-[160px] relative overflow-hidden ${
                    isFlashed === "up" ? "flash-up" : isFlashed === "down" ? "flash-down" : ""
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      {asset.countryFlag ? (
                        <span className="text-2xl filter drop-shadow">{asset.countryFlag}</span>
                      ) : (
                        <div className={`w-10 h-10 rounded-full ${asset.logoColor || "bg-primary-container"} flex items-center justify-center text-white font-black text-xs shadow-inner group-hover:scale-105 transition-transform`}>
                          {asset.logoText || asset.symbol.substring(0, 2)}
                        </div>
                      )}
                      <div>
                        <h3 className="font-extrabold text-[#191b24] text-sm group-hover:text-primary transition-colors flex items-center gap-1.5">
                          {asset.symbol}
                          {watchlist.includes(asset.symbol) && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                        </h3>
                        <span className="text-[11px] text-text-muted font-medium block truncate max-w-[120px]">{asset.name}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono font-bold text-[#191b24] text-md tracking-tight">{asset.lastPrice}</div>
                      <div className={`text-xs font-extrabold flex items-center justify-end gap-0.5 mt-0.5 ${
                        isPositive ? "text-bullish-green" : "text-bearish-red"
                      }`}>
                        {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        {asset.chg}
                      </div>
                    </div>
                  </div>

                  {/* SVG Sparkline drawing */}
                  <div className="h-12 w-full mt-4 flex items-end">
                    <Sparkline points={asset.sparkline} isPositive={isPositive} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Master Asset List Table Section */}
        <section className="mb-20">
          <div className="bg-white rounded-2xl border border-border-subtle overflow-hidden shadow-sm">
            <div className="px-6 py-4.5 border-b border-border-subtle flex items-center justify-between bg-slate-50">
              <h3 className="text-md font-extrabold text-[#191b24] flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                World Markets Ticker Directory
              </h3>
              <span className="text-xs text-text-muted font-bold">
                Showing {displayAssets.length} assets
              </span>
            </div>

            {/* Scrollable table container */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#F0F3FA] border-b border-border-subtle">
                  <tr>
                    <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider">Symbol</th>
                    <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider">Last Price</th>
                    <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider">Change %</th>
                    <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider hidden md:table-cell">Region / Capitalization</th>
                    <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider text-right">Market Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {displayAssets.map((asset) => {
                    const isPositive = !asset.chg.startsWith("-");
                    const isFlashed = flashStates[asset.symbol];

                    return (
                      <tr 
                        key={asset.symbol}
                        onClick={() => setSelectedAsset(asset)}
                        className={`hover:bg-[#F0F3FA]/70 transition-all cursor-pointer group hover:translate-x-1.5 duration-200 ${
                          isFlashed === "up" ? "flash-up" : isFlashed === "down" ? "flash-down" : ""
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {asset.countryFlag ? (
                              <span className="text-2xl filter drop-shadow">{asset.countryFlag}</span>
                            ) : (
                              <div className={`w-8 h-8 rounded-full ${asset.logoColor || "bg-primary-container"} text-white flex items-center justify-center font-bold text-xs`}>
                                {asset.logoText || asset.symbol.substring(0, 2)}
                              </div>
                            )}
                            <div className="flex flex-col">
                              <span className="font-extrabold text-[#191b24] text-sm group-hover:text-primary transition-colors flex items-center gap-1.5 font-mono">
                                {asset.symbol}
                                {watchlist.includes(asset.symbol) && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                              </span>
                              <span className="text-text-muted text-xs font-medium">{asset.name}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono font-bold text-sm text-[#191b24]">
                          {asset.lastPrice}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`font-mono font-bold text-sm flex items-center gap-1 ${
                            isPositive ? "text-bullish-green" : "text-bearish-red"
                          }`}>
                            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                            {asset.chg}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-xs font-semibold text-[#434656] hidden md:table-cell">
                          {asset.region || asset.marketCap || "Global Markets"}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-black tracking-wide ${
                            asset.marketStatus === "Closed" 
                              ? "bg-slate-100 text-text-muted" 
                              : "bg-emerald-50 text-bullish-green border border-emerald-200"
                          }`}>
                            {asset.marketStatus || "Closed"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Dynamic Split Grid Section (US Stocks split, Watchlist, Trends tabbed list) */}
        <section className="mb-10">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Column: Quick US Stocks Tickers & Watchlist */}
            <div className="w-full lg:w-1/3 flex flex-col gap-6">
              
              {/* US Stocks Title */}
              <div>
                <h2 className="text-xl font-black tracking-tight text-[#191b24] mb-4 flex items-center gap-1.5 hover:text-primary cursor-pointer transition-colors">
                  US Market Focus
                  <ChevronRight className="w-5 h-5 text-outline" />
                </h2>
                
                {/* Visual grid cards for heavy weights */}
                <div className="grid grid-cols-2 gap-4">
                  {assets.filter(a => ["NVDA", "AAPL", "AMZN", "TSLA"].includes(a.symbol)).map((asset) => {
                    const isPositive = !asset.chg.startsWith("-");
                    return (
                      <div 
                        key={asset.symbol}
                        onClick={() => setSelectedAsset(asset)}
                        className="bg-white border border-border-subtle p-4 rounded-xl hover:border-primary cursor-pointer hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-extrabold text-[#191b24] text-sm font-mono">{asset.symbol}</span>
                          <span className={`text-xs font-bold ${isPositive ? "text-bullish-green" : "text-bearish-red"}`}>
                            {asset.chg}
                          </span>
                        </div>
                        <span className="text-[10px] text-text-muted font-semibold truncate mb-3">{asset.name}</span>
                        <div className="font-mono font-black text-sm text-[#191b24]">{asset.lastPrice}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Personal watch list panel */}
              <div className="bg-white border border-border-subtle p-5 rounded-2xl shadow-xs">
                <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-slate-100">
                  <h3 className="text-sm font-extrabold text-[#191b24] flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    My Custom Watchlist
                  </h3>
                  <span className="px-2.5 py-0.5 bg-amber-50 text-amber-600 font-extrabold text-[10px] rounded-full border border-amber-200">
                    {watchlistAssets.length} Assets
                  </span>
                </div>

                {watchlistAssets.length === 0 ? (
                  <div className="text-center py-8 px-2 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <Star className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs font-bold text-text-muted">Your watchlist is currently empty.</p>
                    <p className="text-[10px] text-slate-400 mt-1">Click the star or plus buttons next to any ticker to bookmark it.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5 max-h-[220px] overflow-y-auto pr-1">
                    {watchlistAssets.map(asset => {
                      const isPositive = !asset.chg.startsWith("-");
                      return (
                        <div 
                          key={asset.symbol}
                          onClick={() => setSelectedAsset(asset)}
                          className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F0F3FA]/70 cursor-pointer border border-slate-50 hover:border-border-subtle transition-all"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {asset.countryFlag ? (
                              <span className="text-xl filter drop-shadow">{asset.countryFlag}</span>
                            ) : (
                              <div className={`w-7 h-7 rounded-full ${asset.logoColor || "bg-primary-container"} text-white flex items-center justify-center font-bold text-[10px]`}>
                                {asset.symbol.substring(0, 2)}
                              </div>
                            )}
                            <div className="min-w-0">
                              <div className="font-extrabold text-xs text-[#191b24] font-mono leading-none">{asset.symbol}</div>
                              <div className="text-[10px] text-text-muted truncate font-medium mt-0.5 max-w-[100px]">{asset.name}</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <div className="font-mono font-bold text-xs text-[#191b24]">{asset.lastPrice}</div>
                              <div className={`text-[10px] font-extrabold mt-0.5 ${isPositive ? "text-bullish-green" : "text-bearish-red"}`}>
                                {asset.chg}
                              </div>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleWatchlist(asset.symbol);
                              }}
                              className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                              title="Delete bookmark"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Terminal screen mockup frame */}
              <div 
                className="w-full h-44 rounded-2xl bg-cover bg-center border border-border-subtle group relative overflow-hidden shadow-xs cursor-pointer"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuClgRpruEeMuNorb3EwyWmjCS89shDrxqVTbZ0oeTQtDOIgty9Y-ribdE8f9GJkDwS4DL7H9BieKfu7EOU3eWg2FnPUfWNuRq0VT0BYkYBMppIpIwlegduWfg9bDDzJvRdmuhibgR5yNek0HFNa5XsEs4MLpbd2d3JmCecCl4UgswiXP-S34SysVEIrxiCCYFBsIbsULduR2E3toZcCgT5yFwUIcGyR5f4h8oD9Z6J7Y3XckUSgwbOacsGlhg2OcZoizi3F9ZfS6gAO')" }}
                onClick={() => {
                  const spy = assets.find(a => a.symbol === "SPX");
                  if (spy) setSelectedAsset(spy);
                }}
              >
                <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
                  <button className="bg-white text-on-surface px-5 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-2 shadow-xl hover:scale-105 transition-transform">
                    Launch Interactive Terminal <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Right Column: Tabbed Community/Volume/Gainers lists */}
            <div className="w-full lg:w-2/3">
              <div className="border border-border-subtle rounded-2xl bg-white shadow-xs overflow-hidden h-full">
                
                {/* Horizontal list sub-tabs */}
                <div className="border-b border-border-subtle bg-slate-50 overflow-x-auto hide-scrollbar">
                  <nav className="flex px-4 scroll-smooth">
                    {(["Community trends", "Highest volume", "Most volatile", "Gainers", "Losers"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveUsTab(tab)}
                        className={`px-5 py-4.5 border-b-2 text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                          activeUsTab === tab
                            ? "border-primary text-primary bg-white"
                            : "border-transparent text-text-muted hover:text-on-surface"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Sub-tab items table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50/50 border-b border-border-subtle">
                      <tr>
                        <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider">Symbol</th>
                        <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider">Last</th>
                        <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider">Chg %</th>
                        <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider hidden md:table-cell">Market Cap</th>
                        <th className="px-6 py-3.5 text-[10px] uppercase font-black text-text-muted tracking-wider text-right">Watchlist Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeUsDataList.map((item) => {
                        const isPositive = !item.chg.startsWith("-");
                        
                        // Try to find the live asset corresponding to this item symbol to show up-to-date ticking prices
                        const liveItem = assets.find(a => a.symbol === item.symbol);
                        const displayPrice = liveItem ? liveItem.lastPrice : item.last;
                        const displayChg = liveItem ? liveItem.chg : item.chg;
                        const displayPositive = liveItem ? !liveItem.chg.startsWith("-") : isPositive;

                        return (
                          <tr 
                            key={item.symbol}
                            onClick={() => {
                              const found = assets.find(a => a.symbol === item.symbol);
                              if (found) setSelectedAsset(found);
                            }}
                            className="hover:bg-[#F0F3FA]/70 transition-all cursor-pointer group"
                          >
                            <td className="px-6 py-3.5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center font-black text-xs text-[#191b24] border border-border-subtle group-hover:bg-primary group-hover:text-white transition-colors">
                                  {item.initial}
                                </div>
                                <div className="flex flex-col">
                                  <span className="font-extrabold text-[#191b24] text-sm group-hover:text-primary transition-colors font-mono">
                                    {item.symbol}
                                  </span>
                                  <span className="text-[10px] text-text-muted font-medium">{item.name}</span>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-3.5 font-mono font-bold text-xs text-[#191b24]">
                              {displayPrice}
                            </td>
                            <td className="px-6 py-3.5">
                              <span className={`font-mono font-bold text-xs ${
                                displayPositive ? "text-bullish-green" : "text-bearish-red"
                              }`}>
                                {displayChg}
                              </span>
                            </td>
                            <td className="px-6 py-3.5 text-xs font-semibold text-[#434656] hidden md:table-cell">
                              {item.cap}
                            </td>
                            <td className="px-6 py-3.5 text-right">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleToggleWatchlist(item.symbol);
                                }}
                                className="p-1 hover:bg-slate-100 rounded-full text-outline hover:text-amber-500 transition-colors"
                                title="Add to watchlist"
                              >
                                <Star 
                                  className={`w-5 h-5 transition-transform ${
                                    watchlist.includes(item.symbol) 
                                      ? "text-amber-400 fill-amber-400 scale-110" 
                                      : "text-outline hover:scale-105"
                                  }`} 
                                />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Explore movers footer trigger */}
                <div className="p-4 bg-slate-50 text-center border-t border-border-subtle">
                  <button 
                    onClick={() => {
                      setSelectedCategory("US stocks");
                      window.scrollTo({ top: 300, behavior: "smooth" });
                    }}
                    className="text-primary text-xs font-black uppercase tracking-wider hover:underline flex items-center justify-center gap-1.5 mx-auto"
                  >
                    Explore all US Stocks movers
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer Section */}
      <footer className="bg-white border-t border-border-subtle mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-6 gap-8">
          
          {/* Logo & Intro column */}
          <div className="col-span-2">
            <div className="text-lg font-black text-primary mb-3">TradingView</div>
            <p className="text-xs text-text-muted leading-relaxed max-w-xs mb-6">
              The most advanced high-performance platform for technical analysis, real-time market research, and global quantitative financial collaboration.
            </p>
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-outline hover:text-primary cursor-pointer transition-colors text-lg">public</span>
              <span className="material-symbols-outlined text-outline hover:text-primary cursor-pointer transition-colors text-lg">group</span>
              <span className="material-symbols-outlined text-outline hover:text-primary cursor-pointer transition-colors text-lg">bookmark</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-2.5">
            <h4 className="text-[10px] uppercase font-black text-[#191b24] tracking-wider mb-2">Screeners</h4>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Stocks Screener</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">ETFs Explorer</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Bonds Yields</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Crypto Indices</a>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="text-[10px] uppercase font-black text-[#191b24] tracking-wider mb-2">Community</h4>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Trading Ideas</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Pine Scripts</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">House Rules</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Moderators</a>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="text-[10px] uppercase font-black text-[#191b24] tracking-wider mb-2">Company</h4>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">About Us</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Official Blog</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Careers</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Help Center</a>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="text-[10px] uppercase font-black text-[#191b24] tracking-wider mb-2">Legal</h4>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Terms of Use</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Privacy Policy</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Cookie settings</a>
            <a href="#" className="text-xs text-text-muted hover:text-primary hover:underline transition-colors font-medium">Accessibility</a>
          </div>

        </div>

        {/* Footnote citations */}
        <div className="max-w-7xl mx-auto px-6 py-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <span className="text-xs text-text-muted font-medium">
            © {new Date().getFullYear()} TradingView, Inc. All rights reserved.
          </span>
          <div className="flex items-center gap-6 text-xs text-text-muted font-medium">
            <span>Market data provided by ICE Data Services</span>
            <span className="hidden sm:inline">•</span>
            <span>FactSet Reference Data</span>
          </div>
        </div>
      </footer>

      {/* Asset Detail slide-over or Modal layer */}
      {selectedAsset && (
        <AssetDetailModal
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)}
          isWatchlisted={watchlist.includes(selectedAsset.symbol)}
          onToggleWatchlist={() => handleToggleWatchlist(selectedAsset.symbol)}
        />
      )}

    </div>
  );
}
