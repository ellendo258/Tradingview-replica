/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Asset {
  symbol: string;
  name: string;
  lastPrice: string;
  chg: string; // percentage representation, e.g., "+1.42%" or "-0.82%"
  category: "Indices" | "US stocks" | "World stocks" | "Crypto" | "Futures" | "Forex" | "Bonds" | "ETFs" | "Economy";
  region?: string;
  marketStatus?: "Open" | "Closed";
  logoText?: string;
  sparkline: number[]; // relative sparkline values (e.g., [10, 15, 12, ...])
  marketCap?: string;
  logoColor?: string; // Tailwind class name or custom hex
  countryFlag?: string; // Flag emoji
}

export interface TickerAnalysis {
  ticker: string;
  sentiment: "Bullish" | "Bearish" | "Neutral";
  technicalSummary: string;
  support: string;
  resistance: string;
  volatility: "High" | "Medium" | "Low";
  aiSignal: "BUY" | "SELL" | "HOLD" | "ACCUMULATE";
  analystNotes: string[];
  mockNews?: {
    title: string;
    source: string;
    timestamp: string;
    summary: string;
  };
  apiKeyMissing?: boolean;
}
