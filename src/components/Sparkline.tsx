import React from "react";

interface SparklineProps {
  points: number[];
  isPositive: boolean;
  className?: string;
}

export default function Sparkline({ points, isPositive, className = "h-12 w-full" }: SparklineProps) {
  if (!points || points.length < 2) return null;

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min === 0 ? 1 : max - min;

  const width = 100;
  const height = 32;

  // Map each data point to SVG coordinate space
  const svgPoints = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * width;
    // Invert y because (0,0) is top-left in SVG space
    const y = height - ((val - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  });

  const pathData = `M ${svgPoints.join(" L ")}`;

  // Stroke color based on positive or negative movement
  const strokeColor = isPositive ? "#089981" : "#F23645";

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} preserveAspectRatio="none">
      <path
        d={pathData}
        stroke={strokeColor}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
