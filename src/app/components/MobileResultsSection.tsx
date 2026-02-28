import { motion } from "motion/react";
import { Download, RefreshCw, CheckCircle, AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";

interface MetricData {
  label: string;
  value: number;
  description: string;
}

export function MobileResultsSection() {
  const [animatedScore, setAnimatedScore] = useState(0);
  const finalScore = 87;
  const isAuthentic = finalScore >= 70;

  // Animate the score counting up
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = finalScore / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= finalScore) {
        setAnimatedScore(finalScore);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const metrics: MetricData[] = [
    {
      label: "AI Pattern Detection",
      value: 12,
      description: "Low AI fingerprint",
    },
    {
      label: "Source Credibility",
      value: 94,
      description: "Highly credible",
    },
    {
      label: "Language Consistency",
      value: 88,
      description: "Natural flow",
    },
  ];

  return (
    <section
      className="min-h-screen relative flex flex-col items-center justify-start px-6 pt-24 pb-12"
      style={{
        backgroundColor: "#0A0E27",
      }}
    >
      {/* Main Results Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-md"
      >
        {/* Glow effect */}
        <div
          className="absolute -inset-1 rounded-3xl blur-xl opacity-30"
          style={{
            background:
              "linear-gradient(135deg, rgba(107, 78, 255, 0.4) 0%, rgba(107, 78, 255, 0.2) 100%)",
          }}
        />

        {/* Card container */}
        <div
          className="relative rounded-3xl border border-white/10 overflow-hidden"
          style={{ background: "#0D1117" }}
        >
          {/* Header */}
          <div
            className="border-b border-white/10 p-6"
            style={{ background: "rgba(255, 255, 255, 0.02)" }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl mb-2"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Analysis Complete
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm"
              style={{ color: "#A0AEC0" }}
            >
              Advanced AI detection complete
            </motion.p>
          </div>

          {/* Score Circle */}
          <div className="p-8 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              {/* Circular progress */}
              <svg width="200" height="200" className="transform -rotate-90">
                {/* Background circle */}
                <circle
                  cx="100"
                  cy="100"
                  r="85"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.05)"
                  strokeWidth="10"
                />
                {/* Progress circle */}
                <motion.circle
                  cx="100"
                  cy="100"
                  r="85"
                  fill="none"
                  stroke="#6B4EFF"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 85}
                  initial={{ strokeDashoffset: 2 * Math.PI * 85 }}
                  animate={{
                    strokeDashoffset: 2 * Math.PI * 85 * (1 - finalScore / 100),
                  }}
                  transition={{ duration: 2, delay: 0.6, ease: "easeOut" }}
                  style={{
                    filter: "drop-shadow(0 0 8px rgba(107, 78, 255, 0.6))",
                  }}
                />
              </svg>

              {/* Score text in center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1 }}
                  className="text-5xl"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    color: "#6B4EFF",
                  }}
                >
                  {animatedScore}%
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="text-base mt-2"
                  style={{ color: "#A0AEC0" }}
                >
                  Authentic
                </motion.div>
              </div>
            </motion.div>

            {/* Verdict Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="mt-6 px-6 py-3 rounded-full border flex items-center gap-2"
              style={{
                background: isAuthentic
                  ? "rgba(34, 197, 94, 0.1)"
                  : "rgba(239, 68, 68, 0.1)",
                borderColor: isAuthentic
                  ? "rgba(34, 197, 94, 0.3)"
                  : "rgba(239, 68, 68, 0.3)",
              }}
            >
              {isAuthentic ? (
                <CheckCircle className="w-5 h-5" style={{ color: "#22c55e" }} />
              ) : (
                <AlertTriangle className="w-5 h-5" style={{ color: "#ef4444" }} />
              )}
              <span
                className="text-base font-semibold uppercase tracking-wider"
                style={{
                  color: isAuthentic ? "#22c55e" : "#ef4444",
                }}
              >
                {isAuthentic ? "AUTHENTIC" : "AI GENERATED"}
              </span>
            </motion.div>
          </div>

          {/* Metrics Section */}
          <div className="p-6 pt-0">
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.6 }}
              className="text-lg mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Detailed Metrics
            </motion.h3>

            <div className="space-y-3">
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.8 + index * 0.1 }}
                  className="p-4 rounded-2xl border border-white/10"
                  style={{ background: "rgba(255, 255, 255, 0.02)" }}
                >
                  {/* Metric header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div
                        className="text-base font-semibold mb-1"
                        style={{ color: "#ffffff" }}
                      >
                        {metric.label}
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: "#A0AEC0" }}
                      >
                        {metric.description}
                      </div>
                    </div>
                    <div
                      className="text-xl font-bold ml-3"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        color: "#6B4EFF",
                      }}
                    >
                      {metric.value}%
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ background: "rgba(255, 255, 255, 0.05)" }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(90deg, #6B4EFF 0%, #8B5CF6 100%)",
                        boxShadow: "0 0 10px rgba(107, 78, 255, 0.5)",
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{
                        duration: 1.5,
                        delay: 2 + index * 0.1,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Action Buttons - Stacked vertically on mobile */}
          <div className="p-6 pt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.3 }}
              className="space-y-3"
            >
              {/* Download Report - Outlined, 56px touch target */}
              <motion.button
                className="w-full rounded-2xl text-base font-semibold flex items-center justify-center gap-3"
                style={{
                  height: "56px",
                  background: "transparent",
                  border: "2px solid rgba(107, 78, 255, 0.5)",
                  color: "#6B4EFF",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Download className="w-5 h-5" />
                Download Report
              </motion.button>

              {/* Verify Another - Filled, 56px touch target */}
              <motion.button
                className="relative w-full rounded-2xl text-base font-semibold flex items-center justify-center gap-3 overflow-hidden"
                style={{
                  height: "56px",
                  background: "#6B4EFF",
                  border: "2px solid rgba(107, 78, 255, 0.5)",
                  color: "#ffffff",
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
                    repeatDelay: 3,
                  }}
                />
                <RefreshCw className="w-5 h-5 relative" />
                <span className="relative">Verify Another</span>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2.5 }}
        className="mt-6 text-center text-xs px-6"
        style={{ color: "#A0AEC0" }}
      >
        Analysis completed in 2.8s
        <br />
        Powered by advanced AI detection
      </motion.div>
    </section>
  );
}
