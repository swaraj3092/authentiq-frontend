import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface AuthenticityMeterProps {
  percentage: number;
}

export function AuthenticityMeter({ percentage }: AuthenticityMeterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        setDisplayValue(current);
        if (current >= percentage) {
          clearInterval(interval);
        }
      }, 20);
      return () => clearInterval(interval);
    }, 500);

    return () => clearTimeout(timer);
  }, [percentage]);

  // Calculate color based on percentage
  const getColor = (value: number) => {
    if (value >= 80) return "url(#purpleGradient)"; // purple gradient
    if (value >= 50) return "#8B5CF6"; // purple
    return "#ef4444"; // red
  };

  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (displayValue / 100) * circumference;
  const color = getColor(displayValue);
  
  // For glow effect, use solid purple color
  const glowColor = displayValue >= 80 ? "#8B5CF6" : (displayValue >= 50 ? "#8B5CF6" : "#ef4444");

  return (
    <div className="relative w-64 h-64 mx-auto">
      {/* Background glow */}
      <motion.div 
        className="absolute inset-0 rounded-full blur-3xl"
        style={{ backgroundColor: glowColor }}
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* SVG Circle */}
      <svg className="w-full h-full transform -rotate-90">
        {/* Define gradient */}
        <defs>
          <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6B4EFF" />
            <stop offset="100%" stopColor="#9B7FFF" />
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle
          cx="128"
          cy="128"
          r="90"
          fill="none"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="12"
        />
        {/* Progress circle */}
        <motion.circle
          cx="128"
          cy="128"
          r="90"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            filter: `drop-shadow(0 0 12px ${glowColor})`,
          }}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
      </svg>
      
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center"
        >
          <div 
            className="text-7xl mb-1 tabular-nums tracking-tight"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              fontWeight: 800,
              color: glowColor,
              textShadow: `0 0 30px ${glowColor}40`,
            }}
          >
            {displayValue}%
          </div>
          <div 
            className="text-xs tracking-[0.3em] uppercase"
            style={{ color: "rgba(255, 255, 255, 0.5)" }}
          >
            AUTHENTIC
          </div>
        </motion.div>
      </div>
    </div>
  );
}