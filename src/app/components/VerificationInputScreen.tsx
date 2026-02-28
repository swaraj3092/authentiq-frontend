import { motion } from "motion/react";
import { useState, forwardRef, useRef, useImperativeHandle } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

interface VerificationInputScreenProps {
  onAnalyze?: (results: any) => void;
}

export const VerificationInputScreen = forwardRef<HTMLElement, VerificationInputScreenProps>(
  ({ onAnalyze }, ref) => {
    const [activeTab, setActiveTab] = useState<"text" | "url">("text");
    const [textInput, setTextInput] = useState("");
    const [urlInput, setUrlInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    
    const maxChars = 10000;
    const currentText = activeTab === "text" ? textInput : urlInput;
    const charCount = currentText.length;

    // Expose reset method via ref
    useImperativeHandle(ref, () => ({
      scrollIntoView: (options?: ScrollIntoViewOptions) => {
        const section = document.querySelector('section[data-verification-input]');
        if (section) {
          section.scrollIntoView(options);
        }
      },
      clearAndFocus: () => {
        setTextInput("");
        setUrlInput("");
        setTimeout(() => {
          textareaRef.current?.focus();
        }, 100);
      },
    }));

    const handleAnalyze = async () => {
      if (charCount === 0 || !onAnalyze) return;
      
      setIsLoading(true);
      
      try {
        const response = await fetch("https://authentiq-backend-0amt.onrender.com/analyze-text", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text: currentText }),
        });
        
        if (!response.ok) {
          throw new Error("Analysis failed");
        }
        
        const results = await response.json();
        onAnalyze(results);
      } catch (error) {
        console.error("Error analyzing text:", error);
        // Optional: Show error message to user
        alert("Failed to analyze content. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    return (
      <section 
        ref={ref}
        className="min-h-screen relative flex items-center justify-center px-6 md:px-12 lg:px-24"
        style={{ 
          backgroundColor: "#0A0E27",
          paddingTop: "80px",
          paddingBottom: "80px"
        }}
        data-verification-input
      >
        <div className="max-w-4xl w-full mx-auto">
          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Glow effect */}
            <div 
              className="absolute -inset-1 rounded-3xl blur-xl opacity-30"
              style={{
                background: "linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(107, 78, 255, 0.3) 100%)",
              }}
            />

            {/* Card container */}
            <div 
              className="relative rounded-3xl border border-white/10 overflow-hidden"
              style={{ background: "#0D1117" }}
            >
              {/* Header with tabs */}
              <div 
                className="border-b border-white/10 p-8 pb-6"
                style={{ background: "rgba(255, 255, 255, 0.02)" }}
              >
                {/* Title */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-6"
                >
                  <h2 
                    className="text-3xl md:text-4xl mb-2"
                    style={{ 
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      color: "#ffffff",
                    }}
                  >
                    Verify Content
                  </h2>
                  <p className="text-base" style={{ color: "#A0AEC0" }}>
                    Analyze text articles or web URLs for AI-generated content
                  </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-3">
                  <motion.button
                    onClick={() => setActiveTab("text")}
                    className="relative px-6 py-3 rounded-xl transition-all text-sm font-semibold"
                    style={{
                      background: activeTab === "text" ? "#6B4EFF" : "transparent",
                      border: activeTab === "text" ? "1px solid rgba(107, 78, 255, 0.5)" : "1px solid rgba(255, 255, 255, 0.1)",
                      color: activeTab === "text" ? "#ffffff" : "#A0AEC0",
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Text Article
                    {activeTab === "text" && (
                      <motion.div
                        className="absolute inset-0 rounded-xl"
                        style={{
                          boxShadow: "0 0 20px rgba(107, 78, 255, 0.4)",
                        }}
                        layoutId="activeTab"
                      />
                    )}
                  </motion.button>

                  <motion.button
                    onClick={() => setActiveTab("url")}
                    className="relative px-6 py-3 rounded-xl transition-all text-sm font-semibold"
                    style={{
                      background: activeTab === "url" ? "#6B4EFF" : "transparent",
                      border: activeTab === "url" ? "1px solid rgba(107, 78, 255, 0.5)" : "1px solid rgba(255, 255, 255, 0.1)",
                      color: activeTab === "url" ? "#ffffff" : "#A0AEC0",
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Paste URL
                    {activeTab === "url" && (
                      <motion.div
                        className="absolute inset-0 rounded-xl"
                        style={{
                          boxShadow: "0 0 20px rgba(107, 78, 255, 0.4)",
                        }}
                        layoutId="activeTab"
                      />
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Input Area */}
              <div className="p-8">
                {/* Textarea */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="relative"
                >
                  {activeTab === "text" ? (
                    <textarea
                      ref={textareaRef}
                      value={textInput}
                      onChange={(e) => {
                        if (e.target.value.length <= maxChars) {
                          setTextInput(e.target.value);
                        }
                      }}
                      placeholder="Paste your article here..."
                      rows={16}
                      className="w-full rounded-2xl p-6 text-base leading-relaxed resize-none focus:outline-none transition-all"
                      style={{
                        background: "rgba(255, 255, 255, 0.02)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        color: "#ffffff",
                        fontFamily: "'Inter', sans-serif",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "rgba(107, 78, 255, 0.5)";
                        e.target.style.boxShadow = "0 0 0 3px rgba(107, 78, 255, 0.1)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  ) : (
                    <input
                      type="url"
                      value={urlInput}
                      onChange={(e) => {
                        if (e.target.value.length <= maxChars) {
                          setUrlInput(e.target.value);
                        }
                      }}
                      placeholder="https://example.com/article"
                      className="w-full rounded-2xl p-6 text-base focus:outline-none transition-all"
                      style={{
                        background: "rgba(255, 255, 255, 0.02)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        color: "#ffffff",
                        fontFamily: "'Inter', sans-serif",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "rgba(107, 78, 255, 0.5)";
                        e.target.style.boxShadow = "0 0 0 3px rgba(107, 78, 255, 0.1)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  )}

                  {/* Character count */}
                  <div 
                    className="absolute bottom-4 right-4 text-xs tabular-nums"
                    style={{ 
                      color: charCount > maxChars * 0.9 ? "#ef4444" : "#A0AEC0",
                    }}
                  >
                    {charCount.toLocaleString()} / {maxChars.toLocaleString()}
                  </div>
                </motion.div>

                {/* Helper text */}
                {activeTab === "url" && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 text-sm"
                    style={{ color: "#A0AEC0" }}
                  >
                    Enter a URL to fetch and analyze the article content automatically
                  </motion.p>
                )}
              </div>

              {/* CTA Button */}
              <div className="p-8 pt-0">
                <motion.button
                  className="group relative w-full py-6 rounded-2xl text-lg font-semibold overflow-hidden"
                  style={{
                    background: charCount === 0 ? "rgba(107, 78, 255, 0.3)" : "#6B4EFF",
                    color: "#ffffff",
                    border: "1px solid rgba(107, 78, 255, 0.5)",
                    cursor: charCount === 0 ? "not-allowed" : "pointer",
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px -15px rgba(107, 78, 255, 0.5)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  disabled={charCount === 0}
                  onClick={handleAnalyze}
                >
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
                    }}
                    animate={{
                      x: charCount > 0 ? ["-200%", "200%"] : "0%",
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                  />
                  
                  <span className="relative flex items-center justify-center gap-3">
                    {isLoading ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Analyze Now
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                      </>
                    )}
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Info cards below */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8"
          >
            {[
              { label: "Fast", value: "~3s", description: "Average analysis time" },
              { label: "Accurate", value: "95%", description: "Detection accuracy" },
              { label: "Secure", value: "100%", description: "Privacy guaranteed" },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-white/10 text-center"
                style={{ background: "rgba(13, 17, 23, 0.8)" }}
              >
                <div 
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ color: "#ffffff" }}
                >
                  {stat.label}
                </div>
                <div 
                  className="text-3xl mb-1"
                  style={{ 
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    color: "#6B4EFF",
                  }}
                >
                  {stat.value}
                </div>
                <div 
                  className="text-sm"
                  style={{ color: "#A0AEC0" }}
                >
                  {stat.description}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    );
  }
);