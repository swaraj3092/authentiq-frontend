import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
      animate={{
        y: [0, 10, 0],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm tracking-widest uppercase" style={{ color: "#8B5CF6" }}>
          Scroll
        </span>
        <ChevronDown className="w-6 h-6" style={{ color: "#8B5CF6" }} />
      </div>
    </motion.div>
  );
}