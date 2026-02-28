import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { TrendingUp, Eye, Zap } from "lucide-react";

interface StatCardProps {
  icon: React.ElementType;
  number: string;
  suffix?: string;
  label: string;
  delay: number;
}

function StatCard({ icon: Icon, number, suffix = "", label, delay }: StatCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);
  const targetValue = parseInt(number);

  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      let current = 0;
      const increment = targetValue / 60; // 60 frames for animation
      const interval = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
          setDisplayValue(targetValue);
          clearInterval(interval);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, 20);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [isInView, targetValue, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: delay / 1000 }}
      whileHover={{ 
        scale: 1.05,
        y: -5,
        transition: { duration: 0.3 }
      }}
      className="group relative cursor-pointer"
    >
      {/* Glow effect */}
      <div 
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
        style={{
          background: "radial-gradient(circle at center, rgba(107, 78, 255, 0.3) 0%, transparent 70%)",
        }}
      />

      {/* Card */}
      <div 
        className="relative p-8 rounded-3xl border border-white/10 backdrop-blur-xl"
        style={{
          background: "#0D1117",
        }}
      >
        {/* Icon */}
        <motion.div 
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
          style={{
            background: "linear-gradient(135deg, rgba(107, 78, 255, 0.2) 0%, rgba(107, 78, 255, 0.1) 100%)",
            border: "1px solid rgba(107, 78, 255, 0.3)",
          }}
          whileHover={{ scale: 1.15, rotate: 10 }}
          transition={{ duration: 0.3 }}
        >
          <Icon className="w-7 h-7" style={{ color: "#6B4EFF" }} />
        </motion.div>

        {/* Number */}
        <div className="mb-2">
          <span 
            className="text-6xl tabular-nums"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              backgroundImage: "linear-gradient(135deg, #6B4EFF 0%, #6B4EFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {displayValue}{suffix}
          </span>
        </div>

        {/* Label */}
        <p 
          className="text-lg leading-relaxed"
          style={{ color: "#A0AEC0" }}
        >
          {label}
        </p>
      </div>
    </motion.div>
  );
}

export function WhyItMattersSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  // Parallax
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section 
      ref={ref}
      className="min-h-screen flex items-center px-6 md:px-12 lg:px-24"
      style={{ backgroundColor: "#0A0E27", paddingTop: "80px", paddingBottom: "80px", position: "relative" }}
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Main headline */}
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
              Impact
            </span>
          </motion.div>

          <h2 
            className="text-5xl md:text-7xl lg:text-8xl leading-tight mb-6"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            Digital Trust is the
            <br />
            <span 
              style={{ 
                backgroundImage: "linear-gradient(135deg, #6B4EFF 0%, #6B4EFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              New Currency
            </span>
          </h2>
          <p 
            className="text-xl max-w-3xl mx-auto leading-relaxed"
            style={{ color: "#A0AEC0" }}
          >
            In a world where AI can create anything, verification becomes essential
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            icon={TrendingUp}
            number="60"
            suffix="%"
            label="Increase in AI-generated misinformation"
            delay={200}
          />
          <StatCard
            icon={Eye}
            number="80"
            suffix="%"
            label="Users can't detect AI-generated images"
            delay={400}
          />
          <StatCard
            icon={Zap}
            number="3"
            suffix="s"
            label="Real-time verification speed"
            delay={600}
          />
        </div>
      </div>
    </section>
  );
}