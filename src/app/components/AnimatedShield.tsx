import { motion } from "motion/react";

interface AnimatedShieldProps {
  size?: number;
}

export function AnimatedShield({ size = 128 }: AnimatedShieldProps) {
  const iconSize = size / 2;
  
  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      {/* Outer glow rings */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: "2px solid rgba(99, 102, 241, 0.3)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: "2px solid rgba(139, 92, 246, 0.3)",
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      {/* Shield container */}
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        animate={{
          rotateY: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          style={{
            width: iconSize,
            height: iconSize,
            filter: "drop-shadow(0 0 20px rgba(99, 102, 241, 0.6))",
          }}
        >
          <motion.path
            d="M12 2L4 6V12C4 16.55 7.16 20.74 12 22C16.84 20.74 20 16.55 20 12V6L12 2Z"
            stroke="url(#gradient)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="url(#fillGradient)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M9 12L11 14L15 10"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 1.5, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="4" y1="2" x2="20" y2="22">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#6B4EFF" />
            </linearGradient>
            <linearGradient id="fillGradient" x1="4" y1="2" x2="20" y2="22">
              <stop offset="0%" stopColor="rgba(99, 102, 241, 0.2)" />
              <stop offset="50%" stopColor="rgba(139, 92, 246, 0.2)" />
              <stop offset="100%" stopColor="rgba(107, 78, 255, 0.2)" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Center glow */}
      <div
        className="absolute inset-0 -z-10 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}