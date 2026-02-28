import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface DNAFingerprintProps {
  score: number;
}

export function DNAFingerprint({ score }: DNAFingerprintProps) {
  const [bars, setBars] = useState<number[]>([]);

  useEffect(() => {
    // Generate DNA-like pattern based on score
    const pattern = Array.from({ length: 40 }, (_, i) => {
      const base = Math.sin((i + score) * 0.3) * 50 + 50;
      const variation = Math.cos(i * 0.8 + score) * 20;
      return Math.max(10, Math.min(90, base + variation));
    });
    setBars(pattern);
  }, [score]);

  // Color based on score - always purple for high scores
  const getColor = (value: number) => {
    if (value >= 70) return "#8B5CF6"; // purple
    if (value >= 40) return "#F5D76E"; // yellow
    return "#ef4444"; // red
  };

  const primaryColor = getColor(score);

  return (
    <div className="relative w-full h-32 flex items-end justify-center gap-1 px-4">
      {/* Glow background */}
      <div 
        className="absolute inset-0 blur-3xl opacity-20"
        style={{ backgroundColor: primaryColor }}
      />
      
      {/* DNA bars */}
      {bars.map((height, index) => (
        <motion.div
          key={index}
          className="relative flex-1 rounded-full"
          style={{
            height: `${height}%`,
            background: `linear-gradient(180deg, ${primaryColor} 0%, ${primaryColor}80 100%)`,
            maxWidth: "6px",
          }}
          initial={{ height: 0, opacity: 0 }}
          animate={{ 
            height: `${height}%`, 
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            height: { duration: 1, delay: index * 0.02, ease: "easeOut" },
            opacity: { 
              duration: 2, 
              delay: index * 0.02,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        />
      ))}

      {/* Label */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center">
        <div 
          className="text-xs uppercase tracking-widest"
          style={{ color: "rgba(255, 255, 255, 0.5)" }}
        >
          DNA Fingerprint
        </div>
      </div>
    </div>
  );
}