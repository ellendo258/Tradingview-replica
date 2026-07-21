import React, { useState, useEffect } from "react";
import { Asset, TickerAnalysis } from "../types";
import InteractiveChart from "./InteractiveChart";
import { X, Sparkles, TrendingUp, TrendingDown, Target, Bell, HelpCircle, Star, Info } from "lucide-react";

interface AssetDetailModalProps {
  asset: Asset;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: () => void;
}

export default function AssetDetailModal({ asset, onClose, isWatchlisted, onToggleWatchlist }: AssetDetailModalProps) {
  const [analysis, setAnalysis] = useState<TickerAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPositive = !asset.chg.startsWith("-");

  // Fetch AI Technical Analysis from the backend
  const fetchAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          symbol: asset.symbol,
          name: asset.name,
          lastPrice: asset.lastPrice,
          chg: asset.chg,
          category: asset.category
        })
      });

      if (!response.ok) {
        throw new Error("Failed to retrieve analysis.");
      }

      const data = await response.json();
      setAnalysis(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  // Automatically fetch technical analysis on asset switch
  useEffect(() => {
    fetchAnalysis();
  }, [asset.symbol]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-white dark:bg-slate-950 rounded-2xl border border-border-subtle shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left main content block (Header & Chart) */}
        <div className="flex-1 p-6 md:p-8 flex flex-col overflow-y-auto border-r border-border-subtle">
          
          {/* Header row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              {/* Asset emblem */}
              {asset.countryFlag ? (
                <span className="text-3xl filter drop-shadow">{asset.countryFlag}</span>
              ) : (
                <div className={`w-12 h-12 rounded-full ${asset.logoColor || "bg-primary-container"} text-white flex items-center justify-center font-bold text-sm shadow-inner`}>
                  {asset.logoText || asset.symbol.substring(0, 2)}
                </div>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-black tracking-tight text-[#191b24]">{asset.symbol}</h2>
                  <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-slate-100 rounded-md text-[#6A6D78]">
                    {asset.category}
                  </span>
                </div>
                <p className="text-sm text-text-muted font-medium">{asset.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Watchlist toggle */}
              <button
                onClick={onToggleWatchlist}
                className={`p-2.5 rounded-xl border transition-all ${
                  isWatchlisted 
                    ? "bg-amber-50 border-amber-300 text-amber-500 hover:bg-amber-100" 
                    : "border-border-subtle text-text-muted hover:text-on-surface hover:bg-slate-50"
                }`}
                title={isWatchlisted ? "Remove from watchlist" : "Add to watchlist"}
              >
                <Star className="w-5 h-5" fill={isWatchlisted ? "currentColor" : "none"} />
              </button>
              
              {/* Close button */}
              <button
                onClick={onClose}
                className="p-2.5 rounded-xl border border-border-subtle text-text-muted hover:text-on-surface hover:bg-slate-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Price display row */}
          <div className="flex items-baseline gap-3 mb-6 bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-100">
            <span className="text-4xl font-black font-mono tracking-tight text-[#191b24]">
              {asset.lastPrice}
            </span>
            <span className={`text-md font-bold px-2.5 py-0.5 rounded-lg flex items-center gap-1 ${
              isPositive ? "text-bullish-green bg-emerald-50" : "text-bearish-red bg-rose-50"
            }`}>
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {asset.chg}
            </span>
          </div>

          {/* Embedded Interactive Chart */}
          <div className="flex-1 min-h-[300px]">
            <InteractiveChart 
              symbol={asset.symbol} 
              name={asset.name} 
              basePrice={asset.lastPrice} 
              isPositive={isPositive} 
            />
          </div>
        </div>

        {/* Right side panel (Gemini AI Insights & Fictional News) */}
        <div className="w-full md:w-[350px] bg-slate-50 dark:bg-slate-900 p-6 flex flex-col overflow-y-auto max-h-[50vh] md:max-h-[85vh]">
          
          <div className="flex items-center gap-2 mb-6 border-b border-border-subtle pb-3">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="text-md font-extrabold text-[#191b24] uppercase tracking-wide">
              Gemini AI Technical Desk
            </h3>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs text-text-muted font-bold animate-pulse">Running advanced signal models...</p>
            </div>
          ) : error ? (
            <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex flex-col gap-2">
              <p className="font-bold">Model unavailable</p>
              <p>{error}</p>
              <button 
                onClick={fetchAnalysis}
                className="mt-2 text-xs text-white bg-rose-600 hover:bg-rose-700 py-1 rounded font-bold"
              >
                Retry Request
              </button>
            </div>
          ) : analysis ? (
            <div className="flex flex-col gap-5 text-sm">
              
              {/* API Key Missing Info Banner */}
              {analysis.apiKeyMissing && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex gap-2.5 text-xs text-amber-800">
                  <Info className="w-4 h-4 flex-shrink-0 text-amber-500 mt-0.5" />
                  <div>
                    <span className="font-bold">Preconfigured Mock Data Active</span>. Add your actual <span className="font-semibold">GEMINI_API_KEY</span> in the Secrets panel to activate live generative analysis for any asset.
                  </div>
                </div>
              )}

              {/* Sentiment Badge & Action Signal */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-xl border border-border-subtle flex flex-col shadow-sm">
                  <span className="text-[10px] text-text-muted uppercase font-bold tracking-wide">Sentiment</span>
                  <span className={`text-md font-extrabold mt-1 ${
                    analysis.sentiment === "Bullish" ? "text-bullish-green" : 
                    analysis.sentiment === "Bearish" ? "text-bearish-red" : "text-amber-600"
                  }`}>
                    {analysis.sentiment}
                  </span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-border-subtle flex flex-col shadow-sm">
                  <span className="text-[10px] text-text-muted uppercase font-bold tracking-wide">Action Signal</span>
                  <span className={`text-md font-extrabold mt-1 text-primary`}>
                    {analysis.aiSignal}
                  </span>
                </div>
              </div>

              {/* Technical summary text */}
              <div className="bg-white p-4 rounded-xl border border-border-subtle shadow-sm">
                <p className="text-xs font-semibold leading-relaxed text-[#434656]">
                  "{analysis.technicalSummary}"
                </p>
              </div>

              {/* Key boundaries (Support/Resistance) */}
              <div className="bg-white p-4 rounded-xl border border-border-subtle shadow-sm flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-text-muted font-bold flex items-center gap-1">
                    <Target className="w-3 h-3 text-red-500" /> Overhead Resistance:
                  </span>
                  <span className="font-mono font-bold text-bearish-red">{analysis.resistance}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-2">
                  <span className="text-text-muted font-bold flex items-center gap-1">
                    <Target className="w-3 h-3 text-green-500" /> Dynamic Support:
                  </span>
                  <span className="font-mono font-bold text-bullish-green">{analysis.support}</span>
                </div>
              </div>

              {/* Analyst bullet notes */}
              <div className="bg-white p-4 rounded-xl border border-border-subtle shadow-sm">
                <h4 className="text-[10px] text-text-muted uppercase font-black tracking-wider mb-3">
                  Technical Desk Log
                </h4>
                <ul className="flex flex-col gap-2.5 text-xs text-text-muted leading-relaxed">
                  {analysis.analystNotes.map((note, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Breaking AI News story */}
              {analysis.mockNews && (
                <div className="mt-2 bg-gradient-to-tr from-slate-900 to-indigo-950 text-white p-4 rounded-xl shadow-lg border border-white/5 flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] text-indigo-200 uppercase font-bold">
                    <span>{analysis.mockNews.source}</span>
                    <span>{analysis.mockNews.timestamp}</span>
                  </div>
                  <h4 className="text-xs font-black leading-snug text-indigo-100 hover:text-white transition-colors">
                    {analysis.mockNews.title}
                  </h4>
                  <p className="text-[11px] text-indigo-200/80 leading-relaxed font-light">
                    {analysis.mockNews.summary}
                  </p>
                </div>
              )}

            </div>
          ) : null}

        </div>
      </div>
    </div>
  );
}
