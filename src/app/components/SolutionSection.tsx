import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Upload, Cpu, CheckCircle2 } from "lucide-react";
import { AuthenticityMeter } from "./AuthenticityMeter";
import { DNAFingerprint } from "./DNAFingerprint";
import { ConfidenceBar } from "./ConfidenceBar";

const steps = [
  {
    icon: Upload,
    number: "01",
    title: "Upload Content",
    description: "Submit text, images, or documents for analysis",
  },
  {
    icon: Cpu,
    number: "02",
    title: "AI Analysis Engine",
    description: "Multi-model verification and pattern detection",
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Authenticity Score",
    description: "Confidence percentage and detailed report",
  },
];

export function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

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
              Our Solution
            </span>
          </motion.div>

          <h2 
            className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              backgroundImage: "linear-gradient(135deg, #6B4EFF 0%, #6B4EFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Content Authenticity Verifier
          </h2>
          <p 
            className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#A0AEC0" }}
          >
            Cutting-edge AI detection that reveals the truth behind every piece of content
          </p>
        </motion.div>

        {/* Glass card container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          {/* Glow effect */}
          <div 
            className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
            style={{
              background: "linear-gradient(135deg, rgba(107, 78, 255, 0.3) 0%, rgba(107, 78, 255, 0.3) 100%)",
            }}
          />
          
          {/* Main card */}
          <div 
            className="relative rounded-3xl border border-white/10 p-8 md:p-12 backdrop-blur-xl"
            style={{
              background: "#0D1117",
            }}
          >
            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                  className="text-center relative"
                >
                  <div className="flex flex-col items-center gap-4">
                    {/* Icon */}
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, rgba(107, 78, 255, 0.2) 0%, rgba(107, 78, 255, 0.1) 100%)",
                        border: "1px solid rgba(107, 78, 255, 0.3)",
                      }}
                    >
                      <step.icon className="w-8 h-8" style={{ color: "#6B4EFF" }} />
                    </div>
                    
                    {/* Number */}
                    <div 
                      className="text-sm tracking-widest font-semibold"
                      style={{ 
                        color: "#6B4EFF",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {step.number}
                    </div>
                    
                    {/* Title */}
                    <h3 
                      className="text-xl leading-tight"
                      style={{ 
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 600,
                        color: "#ffffff",
                      }}
                    >
                      {step.title}
                    </h3>
                    
                    {/* Description */}
                    <p 
                      className="text-sm leading-relaxed"
                      style={{ color: "#A0AEC0" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Divider */}
            <div className="w-full h-px mb-12" style={{ background: "rgba(255, 255, 255, 0.1)" }} />

            {/* Results Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Authenticity Meter */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <AuthenticityMeter percentage={87} />
              </motion.div>

              {/* Right: Stats and bars */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="flex flex-col gap-6"
              >
                {/* Confidence Bar */}
                <div 
                  className="p-6 rounded-xl backdrop-blur-sm border border-white/10"
                  style={{ background: "#0D1117" }}
                >
                  <ConfidenceBar value={87} />
                </div>

                {/* Risk Level */}
                <div 
                  className="p-6 rounded-xl backdrop-blur-sm border border-white/10"
                  style={{ background: "#0D1117" }}
                >
                  <div className="text-sm tracking-wide uppercase mb-3" style={{ color: "#A0AEC0" }}>
                    Risk Assessment
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div 
                      className="px-4 py-2 rounded-lg text-sm font-semibold"
                      style={{ 
                        background: "#6B4EFF",
                        color: "#ffffff",
                        border: "1px solid rgba(107, 78, 255, 0.3)",
                      }}
                    >
                      LOW RISK
                    </div>
                    <div className="text-sm" style={{ color: "#A0AEC0" }}>
                      Content appears authentic
                    </div>
                  </div>
                </div>

                {/* DNA Fingerprint */}
                <div 
                  className="p-6 rounded-xl backdrop-blur-sm border border-white/10"
                  style={{ background: "#0D1117" }}
                >
                  <div className="text-sm tracking-wide uppercase mb-6 text-center" style={{ color: "#A0AEC0" }}>
                    Authenticity Pattern
                  </div>
                  <DNAFingerprint score={87} />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}