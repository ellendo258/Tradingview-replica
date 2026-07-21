import React, { useState, useRef, useEffect } from "react";
import { Asset } from "../types";
import { Search, X, TrendingUp, TrendingDown } from "lucide-react";

interface SearchBoxProps {
  assets: Asset[];
  onSelectAsset: (asset: Asset) => void;
}

export default function SearchBox({ assets, onSelectAsset }: SearchBoxProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter assets based on search query
  const filteredAssets = query.trim() === ""
    ? []
    : assets.filter(asset => 
        asset.symbol.toLowerCase().includes(query.toLowerCase()) ||
        asset.name.toLowerCase().includes(query.toLowerCase()) ||
        asset.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6);

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (asset: Asset) => {
    onSelectAsset(asset);
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xs">
      <div className="flex items-center bg-surface-gray rounded-xl px-3 py-1.5 gap-2 border border-border-subtle group focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 transition-all">
        <Search className="w-4 h-4 text-outline" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="bg-transparent border-none focus:outline-none text-sm w-full p-0 text-[#191b24] placeholder-outline outline-none"
          placeholder="Search tickers (e.g. NVDA, BTC)..."
        />
        {query && (
          <button 
            onClick={() => setQuery("")}
            className="p-0.5 hover:bg-slate-200 rounded-full text-outline"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Autocomplete suggestions dropdown */}
      {isOpen && filteredAssets.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-border-subtle rounded-xl shadow-xl overflow-hidden z-50 animate-fade-in divide-y divide-slate-100">
          <div className="px-3 py-1.5 text-[10px] text-text-muted font-black uppercase tracking-wider bg-slate-50">
            Market Tickers
          </div>
          {filteredAssets.map(asset => {
            const isPositive = !asset.chg.startsWith("-");
            return (
              <button
                key={asset.symbol}
                onClick={() => handleSelect(asset)}
                className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex flex-col">
                    <span className="font-extrabold text-[#191b24] text-sm font-mono">{asset.symbol}</span>
                    <span className="text-xs text-text-muted max-w-[150px] truncate">{asset.name}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-bold text-xs font-mono">{asset.lastPrice}</span>
                  <span className={`text-[10px] font-bold flex items-center gap-0.5 ${
                    isPositive ? "text-bullish-green" : "text-bearish-red"
                  }`}>
                    {asset.chg}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {isOpen && query.trim() !== "" && filteredAssets.length === 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-border-subtle rounded-xl shadow-xl overflow-hidden z-50 p-4 text-center">
          <p className="text-xs text-text-muted font-bold">No tickers match "{query}"</p>
        </div>
      )}
    </div>
  );
}
