import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AlertTriangle, Image, Newspaper } from "lucide-react";

const problems = [
  {
    icon: Newspaper,
    title: "Fake News",
    description: "AI-generated misinformation spreads faster than truth",
  },
  {
    icon: Image,
    title: "Synthetic Media",
    description: "Photo-realistic images created entirely by AI",
  },
  {
    icon: AlertTriangle,
    title: "Deepfakes",
    description: "Manipulated videos indistinguishable from reality",
  },
];

export function ProblemSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  // Parallax effect
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section 
      ref={ref}
      className="min-h-screen flex items-center px-6 md:px-12 lg:px-24"
      style={{ backgroundColor: "#0A0E27", paddingTop: "80px", paddingBottom: "80px", position: "relative" }}
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left side - Big typography */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ paddingLeft: "48px" }}
          >
            {/* Eyebrow text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <span 
                className="inline-block px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase"
                style={{
                  background: "#6B4EFF",
                  color: "#ffffff",
                }}
              >
                The Challenge
              </span>
            </motion.div>

            <h2 
              className="text-5xl md:text-6xl lg:text-7xl leading-[1.15] mb-6"
              style={{ 
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                backgroundImage: "linear-gradient(135deg, #ffffff 0%, #6B4EFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                wordWrap: "break-word",
                overflowWrap: "break-word",
                maxWidth: "100%",
              }}
            >
              AI is rewriting reality.
            </h2>

            <p 
              className="text-lg md:text-xl leading-relaxed"
              style={{ 
                color: "#A0AEC0",
                maxWidth: "100%",
              }}
            >
              In a world where artificial intelligence can generate convincing content in seconds, distinguishing truth from fiction has become critical.
            </p>
          </motion.div>

          {/* Right side - Animated cards */}
          <div className="flex flex-col gap-6">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.03,
                  x: 10,
                  transition: { duration: 0.3 }
                }}
                className="group relative p-6 rounded-2xl backdrop-blur-xl border border-white/10 cursor-pointer"
                style={{
                  background: "#0D1117",
                }}
              >
                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: "radial-gradient(circle at center, rgba(107, 78, 255, 0.15) 0%, transparent 70%)",
                  }}
                />
                
                <div className="relative flex items-start gap-4">
                  <motion.div 
                    className="p-3 rounded-xl flex-shrink-0"
                    style={{ backgroundColor: "rgba(107, 78, 255, 0.15)" }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <problem.icon className="w-6 h-6" style={{ color: "#6B4EFF" }} />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2 leading-tight" style={{ color: "#ffffff" }}>
                      {problem.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#A0AEC0" }}>
                      {problem.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}