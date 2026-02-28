import { motion } from "motion/react";

export function FloatingOrbs() {
  const orbs = [
    { size: 600, color: "#6366F1", left: "-10%", top: "10%", duration: 25 },
    { size: 500, color: "#8B5CF6", right: "-5%", top: "30%", duration: 30 },
    { size: 400, color: "#6B4EFF", left: "5%", bottom: "20%", duration: 35 },
    { size: 450, color: "#8B5CF6", right: "10%", bottom: "10%", duration: 28 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.left,
            right: orb.right,
            top: orb.top,
            bottom: orb.bottom,
            background: `radial-gradient(circle, ${orb.color}30 0%, transparent 70%)`,
            opacity: 0.15,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}