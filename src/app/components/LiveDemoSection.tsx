import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Upload, FileText, ImageIcon, CheckCircle2, Clock, AlertCircle } from "lucide-react";

export function LiveDemoSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [activeTab, setActiveTab] = useState<"text" | "image">("text");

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
              Interactive Demo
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
            See It In Action
          </h2>
          <p 
            className="text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#A0AEC0" }}
          >
            Real-time verification dashboard
          </p>
        </motion.div>

        {/* Demo Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          {/* Outer glow */}
          <div 
            className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
            style={{
              background: "linear-gradient(135deg, rgba(107, 78, 255, 0.3) 0%, rgba(107, 78, 255, 0.3) 100%)",
            }}
          />

          {/* Main dashboard container */}
          <div 
            className="relative rounded-3xl border border-white/10 overflow-hidden backdrop-blur-xl"
            style={{
              background: "rgba(255, 255, 255, 0.02)",
            }}
          >
            {/* Dashboard header */}
            <div 
              className="border-b border-white/10 p-6"
              style={{ background: "rgba(255, 255, 255, 0.02)" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 
                    className="text-2xl mb-1"
                    style={{ 
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 600,
                      color: "#ffffff",
                    }}
                  >
                    Verification Dashboard
                  </h3>
                  <p className="text-sm" style={{ color: "#A0AEC0" }}>
                    Upload content for instant analysis
                  </p>
                </div>
                {/* Tabs */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab("text")}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
                    style={{
                      background: activeTab === "text" ? "rgba(107, 78, 255, 0.2)" : "transparent",
                      border: activeTab === "text" ? "1px solid rgba(107, 78, 255, 0.5)" : "1px solid rgba(255, 255, 255, 0.1)",
                      color: activeTab === "text" ? "#6B4EFF" : "rgba(255, 255, 255, 0.6)",
                    }}
                  >
                    <FileText className="w-4 h-4" />
                    Text
                  </button>
                  <button
                    onClick={() => setActiveTab("image")}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
                    style={{
                      background: activeTab === "image" ? "rgba(107, 78, 255, 0.2)" : "transparent",
                      border: activeTab === "image" ? "1px solid rgba(107, 78, 255, 0.5)" : "1px solid rgba(255, 255, 255, 0.1)",
                      color: activeTab === "image" ? "#6B4EFF" : "rgba(255, 255, 255, 0.6)",
                    }}
                  >
                    <ImageIcon className="w-4 h-4" />
                    Image
                  </button>
                </div>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
              {/* Upload area */}
              <div className="space-y-6">
                {/* Drag & drop zone */}
                <div 
                  className="relative border-2 border-dashed rounded-2xl p-12 text-center group/drop cursor-pointer hover:border-opacity-100 transition-all"
                  style={{ borderColor: "rgba(107, 78, 255, 0.3)" }}
                >
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover/drop:opacity-100 transition-opacity"
                    style={{
                      background: "radial-gradient(circle at center, rgba(107, 78, 255, 0.05) 0%, transparent 70%)",
                    }}
                  />
                  
                  <div className="relative">
                    <Upload 
                      className="w-12 h-12 mx-auto mb-4 group-hover/drop:scale-110 transition-transform" 
                      style={{ color: "#6B4EFF" }} 
                    />
                    <h4 
                      className="text-lg mb-2"
                      style={{ 
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 600,
                        color: "#ffffff",
                      }}
                    >
                      Drop {activeTab} here
                    </h4>
                    <p className="text-sm mb-4" style={{ color: "#A0AEC0" }}>
                      or click to browse
                    </p>
                    <div 
                      className="inline-block px-6 py-2 rounded-lg text-sm"
                      style={{
                        background: "linear-gradient(135deg, rgba(107, 78, 255, 0.2) 0%, rgba(107, 78, 255, 0.1) 100%)",
                        border: "1px solid rgba(107, 78, 255, 0.3)",
                        color: "#6B4EFF",
                      }}
                    >
                      Select File
                    </div>
                  </div>
                </div>

                {/* Text input (if text tab is active) */}
                {activeTab === "text" && (
                  <div 
                    className="rounded-2xl border border-white/10 p-6"
                    style={{ background: "rgba(255, 255, 255, 0.02)" }}
                  >
                    <label 
                      className="block text-sm mb-3"
                      style={{ color: "#A0AEC0" }}
                    >
                      Or paste text directly
                    </label>
                    <textarea
                      placeholder="Enter text to verify..."
                      rows={6}
                      className="w-full bg-transparent border border-white/10 rounded-xl p-4 text-white placeholder:text-white/30 focus:border-[#6B4EFF] focus:outline-none transition-colors resize-none"
                    />
                  </div>
                )}
              </div>

              {/* Analysis result panel */}
              <div 
                className="rounded-2xl border border-white/10 p-6"
                style={{ background: "#0D1117" }}
              >
                <h4 
                  className="text-lg mb-6"
                  style={{ 
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 600,
                    color: "#ffffff",
                  }}
                >
                  Analysis Results
                </h4>

                {/* Timeline status */}
                <div className="space-y-4">
                  {/* Step 1 - Complete */}
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(107, 78, 255, 0.2)" }}
                    >
                      <CheckCircle2 className="w-4 h-4" style={{ color: "#6B4EFF" }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm" style={{ color: "#ffffff" }}>
                          Content Uploaded
                        </span>
                        <span className="text-xs" style={{ color: "#A0AEC0" }}>
                          0.3s
                        </span>
                      </div>
                      <p className="text-xs" style={{ color: "#A0AEC0" }}>
                        File validated and processed
                      </p>
                    </div>
                  </div>

                  {/* Step 2 - In progress */}
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse"
                      style={{ background: "rgba(107, 78, 255, 0.2)" }}
                    >
                      <Clock className="w-4 h-4" style={{ color: "#6B4EFF" }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm" style={{ color: "#ffffff" }}>
                          AI Analysis Running
                        </span>
                        <span className="text-xs" style={{ color: "#A0AEC0" }}>
                          1.2s
                        </span>
                      </div>
                      <p className="text-xs" style={{ color: "#A0AEC0" }}>
                        Checking patterns and signatures
                      </p>
                      {/* Progress bar */}
                      <div 
                        className="mt-2 h-1 rounded-full overflow-hidden"
                        style={{ background: "rgba(255, 255, 255, 0.1)" }}
                      >
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: "linear-gradient(90deg, #6B4EFF 0%, #6B4EFF 100%)" }}
                          initial={{ width: "0%" }}
                          animate={{ width: "67%" }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 3 - Pending */}
                  <div className="flex items-start gap-4 opacity-40">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ border: "1px solid rgba(255, 255, 255, 0.2)" }}
                    >
                      <AlertCircle className="w-4 h-4" style={{ color: "rgba(255, 255, 255, 0.5)" }} />
                    </div>
                    <div className="flex-1">
                      <div className="mb-1">
                        <span className="text-sm" style={{ color: "#ffffff" }}>
                          Generate Report
                        </span>
                      </div>
                      <p className="text-xs" style={{ color: "#A0AEC0" }}>
                        Waiting for analysis completion
                      </p>
                    </div>
                  </div>
                </div>

                {/* Estimated time */}
                <div 
                  className="mt-6 p-4 rounded-xl text-center"
                  style={{ background: "rgba(107, 78, 255, 0.1)" }}
                >
                  <div className="text-xs uppercase tracking-wide mb-1" style={{ color: "#A0AEC0" }}>
                    Estimated Time
                  </div>
                  <div 
                    className="text-2xl"
                    style={{ 
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      color: "#6B4EFF",
                    }}
                  >
                    2.8s
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}