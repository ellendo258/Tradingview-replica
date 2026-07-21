import React, { useState, useMemo, useRef, useEffect } from "react";

interface InteractiveChartProps {
  symbol: string;
  name: string;
  basePrice: string;
  isPositive: boolean;
}

export default function InteractiveChart({ symbol, name, basePrice, isPositive }: InteractiveChartProps) {
  const [timeframe, setTimeframe] = useState<"1D" | "5D" | "1M" | "3M" | "1Y" | "ALL">("1M");
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const numericPrice = useMemo(() => {
    return parseFloat(basePrice.replace(/,/g, ""));
  }, [basePrice]);

  // Generate deterministic mock price curve based on symbol, timeframe, and basePrice
  const chartData = useMemo(() => {
    let count = 30;
    let formatLabel = (idx: number) => `Day ${idx + 1}`;
    
    switch (timeframe) {
      case "1D":
        count = 24;
        formatLabel = (idx: number) => {
          const hour = 9 + Math.floor(idx / 3);
          const min = (idx % 3) * 20;
          return `${hour.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
        };
        break;
      case "5D":
        count = 5;
        const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
        formatLabel = (idx: number) => days[idx % 5];
        break;
      case "1M":
        count = 30;
        formatLabel = (idx: number) => `Jul ${idx + 1}`;
        break;
      case "3M":
        count = 90;
        formatLabel = (idx: number) => `Day ${idx + 1}`;
        break;
      case "1Y":
        count = 12;
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        formatLabel = (idx: number) => months[idx % 12];
        break;
      case "ALL":
        count = 60;
        formatLabel = (idx: number) => `202${Math.floor(idx / 12) + 1} Q${(idx % 4) + 1}`;
        break;
    }

    // Seeded random generation to make curves look beautiful and realistic
    const prices: { price: number; label: string }[] = [];
    let currentPrice = numericPrice * (isPositive ? 0.94 : 1.06); // Start lower/higher for nice visual progress
    
    // Seed helper
    let seed = symbol.charCodeAt(0) + symbol.charCodeAt(symbol.length - 1) + timeframe.charCodeAt(0);
    const random = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    const targetDelta = numericPrice - currentPrice;
    const stepDelta = targetDelta / count;

    for (let i = 0; i < count; i++) {
      // Add a random walk around the target growth step
      const fluctuation = (random() - 0.48) * (numericPrice * 0.015);
      currentPrice += stepDelta + fluctuation;
      
      // Ensure prices don't drop below zero
      if (currentPrice < 0.01) currentPrice = 0.01;
      
      prices.push({
        price: Number(currentPrice.toFixed(2)),
        label: formatLabel(i)
      });
    }

    // Force last element to exactly match the current live price
    if (prices.length > 0) {
      prices[prices.length - 1].price = numericPrice;
    }

    return prices;
  }, [symbol, timeframe, numericPrice, isPositive]);

  // Dimensions of viewport
  const viewWidth = 600;
  const viewHeight = 250;

  const minPrice = useMemo(() => Math.min(...chartData.map(d => d.price)), [chartData]);
  const maxPrice = useMemo(() => Math.max(...chartData.map(d => d.price)), [chartData]);
  const priceRange = useMemo(() => {
    const range = maxPrice - minPrice;
    return range === 0 ? 1 : range;
  }, [maxPrice, minPrice]);

  // Compute SVG Points
  const svgPoints = useMemo(() => {
    return chartData.map((d, idx) => {
      const x = (idx / (chartData.length - 1)) * viewWidth;
      const y = viewHeight - ((d.price - minPrice) / priceRange) * (viewHeight - 40) - 20;
      return { x, y, price: d.price, label: d.label };
    });
  }, [chartData, minPrice, priceRange]);

  // Formatted SVG path attribute
  const pathD = useMemo(() => {
    if (svgPoints.length < 2) return "";
    return `M ${svgPoints.map(p => `${p.x},${p.y}`).join(" L ")}`;
  }, [svgPoints]);

  // Closed shape path for gradient background fill
  const areaD = useMemo(() => {
    if (svgPoints.length < 2) return "";
    return `${pathD} L ${viewWidth},${viewHeight} L 0,${viewHeight} Z`;
  }, [svgPoints, pathD]);

  // Mouse move over container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Map mouseX back to nearest data index
    const percentX = mouseX / rect.width;
    let idx = Math.round(percentX * (chartData.length - 1));
    if (idx < 0) idx = 0;
    if (idx >= chartData.length) idx = chartData.length - 1;

    setHoverIndex(idx);
    setMousePos({ x: mouseX, y: mouseY });
  };

  const handleMouseLeave = () => {
    setHoverIndex(null);
  };

  const activeColor = isPositive ? "rgba(8, 153, 129, 0.1)" : "rgba(242, 54, 69, 0.1)";
  const strokeColor = isPositive ? "#089981" : "#F23645";

  return (
    <div className="flex flex-col h-full">
      {/* Timeframe Selectors */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-2">
          {(["1D", "5D", "1M", "3M", "1Y", "ALL"] as const).map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                timeframe === tf
                  ? "bg-primary text-white shadow-sm"
                  : "bg-surface-gray text-text-muted hover:text-on-surface hover:bg-slate-200"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
        <div className="text-right">
          <span className="text-xs text-text-muted">Scale: </span>
          <span className="text-xs font-bold text-on-surface">Linear</span>
        </div>
      </div>

      {/* SVG Interactive Area */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex-1 min-h-[250px] bg-slate-50 dark:bg-slate-900 border border-border-subtle rounded-xl overflow-hidden cursor-crosshair select-none"
      >
        <svg
          viewBox={`0 0 ${viewWidth} ${viewHeight}`}
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`grad-${symbol}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0.25, 0.5, 0.75].map((p, idx) => (
            <line
              key={idx}
              x1="0"
              y1={viewHeight * p}
              x2={viewWidth}
              y2={viewHeight * p}
              stroke="#D1D4DC"
              strokeWidth="1"
              strokeDasharray="4,4"
              opacity="0.5"
            />
          ))}

          {/* Area under the curve */}
          <path d={areaD} fill={`url(#grad-${symbol})`} />

          {/* Main trendline curve */}
          <path
            d={pathD}
            stroke={strokeColor}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Crosshair guidelines */}
          {hoverIndex !== null && svgPoints[hoverIndex] && (
            <>
              {/* Vertical crosshair line */}
              <line
                x1={svgPoints[hoverIndex].x}
                y1="0"
                x2={svgPoints[hoverIndex].x}
                y2={viewHeight}
                stroke="#6A6D78"
                strokeWidth="1"
                strokeDasharray="3,3"
              />
              {/* Horizontal crosshair line */}
              <line
                x1="0"
                y1={svgPoints[hoverIndex].y}
                x2={viewWidth}
                y2={svgPoints[hoverIndex].y}
                stroke="#6A6D78"
                strokeWidth="1"
                strokeDasharray="3,3"
              />
              {/* Active data point circle */}
              <circle
                cx={svgPoints[hoverIndex].x}
                cy={svgPoints[hoverIndex].y}
                r="6"
                fill={strokeColor}
                stroke="#ffffff"
                strokeWidth="2"
                className="animate-pulse"
              />
            </>
          )}
        </svg>

        {/* Floating crosshair tooltip overlay */}
        {hoverIndex !== null && svgPoints[hoverIndex] && (
          <div className="absolute top-2 left-2 bg-slate-900/90 text-white p-2.5 rounded-lg text-xs font-semibold shadow-xl border border-white/10 pointer-events-none flex flex-col gap-1 backdrop-blur-md">
            <div className="text-slate-400 font-medium">{chartData[hoverIndex].label}</div>
            <div className="flex items-center gap-2">
              <span className="text-slate-300">Val:</span>
              <span className="text-white font-mono text-sm">
                {chartData[hoverIndex].price.toLocaleString()}
              </span>
            </div>
          </div>
        )}

        {/* Real-time price tracking tags on the axes */}
        {hoverIndex !== null && svgPoints[hoverIndex] && (
          <>
            {/* Y Axis Tag */}
            <div
              className="absolute right-0 bg-[#191b24] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-l shadow"
              style={{
                top: `${(svgPoints[hoverIndex].y / viewHeight) * 100}%`,
                transform: "translateY(-50%)"
              }}
            >
              {chartData[hoverIndex].price.toLocaleString()}
            </div>
            {/* X Axis Tag */}
            <div
              className="absolute bottom-0 bg-[#191b24] text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow"
              style={{
                left: `${(svgPoints[hoverIndex].x / viewWidth) * 100}%`,
                transform: "translateX(-50%)"
              }}
            >
              {chartData[hoverIndex].label}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
