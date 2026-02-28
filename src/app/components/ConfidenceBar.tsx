import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface ConfidenceBarProps {
  value: number;
}

export function ConfidenceBar({ value }: ConfidenceBarProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        setDisplayValue(current);
        if (current >= value) {
          clearInterval(interval);
        }
      }, 15);
      return () => clearInterval(interval);
    }, 300);

    return () => clearTimeout(timer);
  }, [value]);

  // Determine gradient color based on value - always purple for high values
  const getGradientColor = () => {
    if (value >= 75) {
      return "#6B4EFF";
    } else if (value >= 50) {
      return "linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)";
    } else if (value >= 25) {
      return "linear-gradient(90deg, #f97316 0%, #fb923c 100%)";
    } else {
      return "linear-gradient(90deg, #ef4444 0%, #f87171 100%)";
    }
  };

  return (
    <div className="w-full">
      {/* Label and value */}
      <div className="flex items-center justify-between mb-3">
        <span 
          className="text-sm uppercase tracking-wider"
          style={{ color: "rgba(255, 255, 255, 0.7)" }}
        >
          Confidence Level
        </span>
        <motion.span 
          className="text-2xl tabular-nums"
          style={{ 
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            color: "#ffffff",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {displayValue}%
        </motion.span>
      </div>

      {/* Bar container */}
      <div 
        className="relative h-3 rounded-full overflow-hidden"
        style={{ background: "rgba(255, 255, 255, 0.1)" }}
      >
        {/* Animated bar */}
        <motion.div
          className="h-full rounded-full relative overflow-hidden"
          style={{
            background: getGradientColor(),
          }}
          initial={{ width: "0%" }}
          animate={{ width: `${displayValue}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Shine effect */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)",
            }}
            animate={{
              x: ["-100%", "200%"],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        </motion.div>

        {/* Markers */}
        <div className="absolute inset-0 flex justify-between px-1">
          {[25, 50, 75].map((mark) => (
            <div
              key={mark}
              className="w-px h-full"
              style={{ background: "rgba(255, 255, 255, 0.2)" }}
            />
          ))}
        </div>
      </div>

      {/* Scale labels */}
      <div className="flex justify-between mt-2 text-xs" style={{ color: "rgba(255, 255, 255, 0.4)" }}>
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
      </div>
    </div>
  );
}