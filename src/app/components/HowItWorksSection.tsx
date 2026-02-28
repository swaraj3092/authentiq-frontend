import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Brain, FileSearch, Network, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Model Detection",
    description: "Identifies signatures from GPT, DALL-E, Midjourney, and other AI systems",
  },
  {
    icon: FileSearch,
    title: "Metadata Analysis",
    description: "Deep inspection of file properties, timestamps, and modification history",
  },
  {
    icon: Network,
    title: "Pattern Recognition",
    description: "Advanced algorithms detect synthetic artifacts invisible to human eye",
  },
  {
    icon: ShieldCheck,
    title: "Source Cross-Verification",
    description: "Compares against trusted databases and reverse image search",
  },
];

export function HowItWorksSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  // Parallax
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section 
      ref={ref}
      className="min-h-screen flex items-center px-6 md:px-12 lg:px-24"
      style={{ backgroundColor: "#0A0E27", paddingTop: "80px", paddingBottom: "80px", position: "relative" }}
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6"
          >
            <span 
              className="inline-block px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase"
              style={{
                background: "#6B4EFF",
                color: "#ffffff",
              }}
            >
              Technology
            </span>
          </motion.div>

          <h2 
            className="text-5xl md:text-6xl lg:text-7xl mb-4 leading-tight"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            How It Works
          </h2>
          <p 
            className="text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#A0AEC0" }}
          >
            Multi-layered verification powered by cutting-edge AI
          </p>
        </motion.div>

        {/* Horizontal scroll cards */}
        <div className="relative">
          {/* Gradient edges */}
          <div 
            className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to right, #0A0E27 0%, transparent 100%)",
            }}
          />
          <div 
            className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to left, #0A0E27 0%, transparent 100%)",
            }}
          />

          {/* Cards container */}
          <div className="overflow-x-auto hide-scrollbar pb-8 pl-8 pr-8">
            <div className="flex gap-6 justify-center" style={{ paddingLeft: "24px" }}>
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -10,
                    transition: { duration: 0.3 }
                  }}
                  className="group relative flex-shrink-0 w-72 p-8 rounded-2xl backdrop-blur-xl border border-white/10 cursor-pointer"
                  style={{
                    background: "#0D1117",
                  }}
                >
                  {/* Hover glow */}
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: "radial-gradient(circle at 50% 0%, rgba(107, 78, 255, 0.2) 0%, transparent 70%)",
                    }}
                  />

                  {/* Content */}
                  <div className="relative">
                    {/* Icon */}
                    <motion.div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                      style={{
                        background: "linear-gradient(135deg, rgba(107, 78, 255, 0.2) 0%, rgba(107, 78, 255, 0.1) 100%)",
                        border: "1px solid rgba(107, 78, 255, 0.3)",
                      }}
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: 10,
                        transition: { duration: 0.3 }
                      }}
                    >
                      <feature.icon className="w-8 h-8" style={{ color: "#6B4EFF" }} />
                    </motion.div>

                    {/* Title */}
                    <h3 
                      className="text-2xl mb-3 leading-tight"
                      style={{ 
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 600,
                        color: "#ffffff",
                      }}
                    >
                      {feature.title}
                    </h3>

                    {/* Description */}
                    <p 
                      className="leading-relaxed"
                      style={{ color: "#A0AEC0" }}
                    >
                      {feature.description}
                    </p>

                    {/* Number badge */}
                    <div 
                      className="absolute top-0 right-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{ 
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 700,
                        color: "rgba(107, 78, 255, 0.3)",
                      }}
                    >
                      {(index + 1).toString().padStart(2, '0')}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}