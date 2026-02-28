import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface CTAFinaleSectionProps {
  onTryVerifier?: () => void;
}

export function CTAFinaleSection({ onTryVerifier }: CTAFinaleSectionProps) {
  return (
    <section 
      className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden"
      style={{ backgroundColor: "#0A0E27", paddingTop: "80px", paddingBottom: "80px", position: "relative" }}
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(107, 78, 255, 0.15) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <div className="relative text-center z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <span 
              className="inline-block px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase"
              style={{
                background: "#6B4EFF",
                color: "#ffffff",
              }}
            >
              Get Started
            </span>
          </motion.div>

          {/* Main headline */}
          <h2 
            className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-[1.05]"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              backgroundImage: "linear-gradient(135deg, #6B4EFF 0%, #6B4EFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Verify Before
            <br />
            You Trust
          </h2>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#A0AEC0" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Join the fight against digital deception and protect what matters most: the truth
          </motion.p>

          {/* CTA Button */}
          <motion.button
            className="group relative px-12 py-6 rounded-2xl text-xl overflow-hidden"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              color: "#ffffff",
              background: "#6B4EFF",
              boxShadow: "0 20px 60px -15px rgba(107, 78, 255, 0.5)",
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 25px 70px -15px rgba(107, 78, 255, 0.7)",
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            onClick={onTryVerifier}
          >
            {/* Glow effect on hover */}
            <motion.div
              className="absolute -inset-2 rounded-2xl blur-xl opacity-0 group-hover:opacity-100"
              style={{
                background: "#6B4EFF",
              }}
              transition={{ duration: 0.3 }}
            />

            {/* Shine effect */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)",
              }}
              animate={{
                x: ["-200%", "200%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />
            
            <span className="relative flex items-center gap-3">
              Try the Verifier
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </span>
          </motion.button>

          {/* Trust indicators */}
          <motion.div
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm"
            style={{ color: "#A0AEC0" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 1 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: "#6B4EFF" }} />
              <span>Free to try</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: "#6B4EFF" }} />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: "#6B4EFF" }} />
              <span>Instant results</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}