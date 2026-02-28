import { motion } from "motion/react";
import { AnimatedShield } from "./AnimatedShield";
import { ChevronDown } from "lucide-react";

export function MobileHeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12"
      style={{
        backgroundColor: "#0A0E27",
      }}
    >
      {/* Background gradient orb */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{
          background: "radial-gradient(circle, #6B4EFF 0%, transparent 70%)",
        }}
      />

      {/* Shield Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mb-8"
      >
        <AnimatedShield size={120} />
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-center mb-6"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: "48px",
          lineHeight: "1.1",
          color: "#ffffff",
        }}
      >
        Truth in the
        <br />
        <span
          style={{
            backgroundImage:
              "linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #6B4EFF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Age of AI
        </span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="text-center mb-8 px-4"
        style={{
          fontSize: "18px",
          lineHeight: "1.6",
          color: "#A0AEC0",
          maxWidth: "340px",
        }}
      >
        Instantly verify whether text or images are AI-generated or manipulated.
      </motion.p>

      {/* CTA Button - 56px height for good touch target */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="relative w-full max-w-xs rounded-2xl font-bold overflow-hidden"
        style={{
          height: "56px",
          background: "#6B4EFF",
          border: "1px solid rgba(107, 78, 255, 0.5)",
          color: "#ffffff",
          fontSize: "18px",
          boxShadow: "0 8px 32px rgba(107, 78, 255, 0.4)",
        }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Shine effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
          }}
          animate={{
            x: ["-200%", "200%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        />
        <span className="relative">Verify Now</span>
      </motion.button>

      {/* Feature Pills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="flex flex-wrap justify-center gap-3 mt-8 px-4"
      >
        {["Fast", "Accurate", "Secure"].map((feature, index) => (
          <div
            key={index}
            className="px-5 py-2 rounded-full text-sm font-semibold"
            style={{
              background: "rgba(107, 78, 255, 0.1)",
              border: "1px solid rgba(107, 78, 255, 0.3)",
              color: "#6B4EFF",
            }}
          >
            {feature}
          </div>
        ))}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-xs uppercase tracking-widest"
          style={{ color: "#A0AEC0" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown className="w-5 h-5" style={{ color: "#6B4EFF" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
