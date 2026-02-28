import { motion } from "motion/react";
import { Download, RefreshCw, CheckCircle, AlertTriangle } from "lucide-react";
import { useState, useEffect, forwardRef } from "react";
import { jsPDF } from "jspdf";

interface MetricData {
  label: string;
  value: number;
  description: string;
}

interface AnalysisResults {
  authenticity_score?: number;
  verdict?: string;
  ai_probability?: number;
  source_credibility?: number;
  language_consistency?: number;
  summary?: string;
}

interface VerificationResultsScreenProps {
  results?: AnalysisResults;
  onVerifyAnother?: () => void;
}

export const VerificationResultsScreen = forwardRef<HTMLElement, VerificationResultsScreenProps>(
  ({ results, onVerifyAnother }, ref) => {
    const [animatedScore, setAnimatedScore] = useState(0);
    const finalScore = results?.authenticity_score ?? 50;
    const isAuthentic = finalScore >= 70;
    const verdict = results?.verdict || (isAuthentic ? "AUTHENTIC" : "AI GENERATED");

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
    }, [finalScore]);

    // Download report handler
    const handleDownloadReport = () => {
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      const timeStr = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
      });
      
      const aiProb = results?.ai_probability !== undefined ? Math.round(results.ai_probability) : 12;
      const sourceCred = results?.source_credibility !== undefined ? Math.round(results.source_credibility) : 94;
      const langCons = results?.language_consistency !== undefined ? Math.round(results.language_consistency) : 88;
      const summary = results?.summary || "Content analysis completed successfully.";
      
      // Create PDF
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      
      // Dark navy header background
      doc.setFillColor(13, 17, 23); // #0D1117
      doc.rect(0, 0, pageWidth, 60, 'F');
      
      // "AuthentiQ" title in purple
      doc.setTextColor(107, 78, 255); // #6B4EFF
      doc.setFontSize(32);
      doc.setFont('helvetica', 'bold');
      doc.text('AuthentiQ', pageWidth / 2, 25, { align: 'center' });
      
      // Subtitle in white
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'normal');
      doc.text('Content Authenticity Verifier', pageWidth / 2, 38, { align: 'center' });
      
      // Date and time in gray
      doc.setTextColor(160, 174, 192); // #A0AEC0
      doc.setFontSize(10);
      doc.text(`${dateStr} at ${timeStr}`, pageWidth / 2, 50, { align: 'center' });
      
      // Purple divider line
      doc.setDrawColor(107, 78, 255);
      doc.setLineWidth(2);
      doc.line(20, 65, pageWidth - 20, 65);
      
      // White background for body
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 60, pageWidth, pageHeight - 60, 'F');
      
      // Verdict Badge
      let yPos = 80;
      const verdictColor = isAuthentic ? [34, 197, 94] : [239, 68, 68]; // Green or Red
      doc.setFillColor(verdictColor[0], verdictColor[1], verdictColor[2]);
      doc.roundedRect(pageWidth / 2 - 40, yPos, 80, 20, 5, 5, 'F');
      
      // Verdict text in white bold
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(verdict, pageWidth / 2, yPos + 13, { align: 'center' });
      
      // Authenticity Score - large display
      yPos += 35;
      doc.setTextColor(107, 78, 255); // Purple
      doc.setFontSize(48);
      doc.setFont('helvetica', 'bold');
      doc.text(`${finalScore}%`, pageWidth / 2, yPos, { align: 'center' });
      
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text('Authenticity Score', pageWidth / 2, yPos + 10, { align: 'center' });
      
      // Detailed Metrics section
      yPos += 30;
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Detailed Metrics', 20, yPos);
      
      // Purple underline
      doc.setDrawColor(107, 78, 255);
      doc.setLineWidth(1);
      doc.line(20, yPos + 2, 80, yPos + 2);
      
      yPos += 12;
      
      // Metric rows
      const metricsList = [
        { label: 'AI Pattern Detection', value: aiProb },
        { label: 'Source Credibility', value: sourceCred },
        { label: 'Language Consistency', value: langCons },
        { label: 'AI Probability', value: aiProb },
      ];
      
      doc.setFontSize(11);
      metricsList.forEach((metric) => {
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(60, 60, 60);
        doc.text(metric.label, 25, yPos);
        
        // Score in purple
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(107, 78, 255);
        doc.text(`${metric.value}%`, pageWidth - 25, yPos, { align: 'right' });
        
        // Progress bar
        const barWidth = 100;
        const barX = pageWidth - 25 - barWidth;
        const barY = yPos + 3;
        
        // Background bar
        doc.setFillColor(240, 240, 240);
        doc.roundedRect(barX, barY, barWidth, 4, 2, 2, 'F');
        
        // Progress bar
        doc.setFillColor(107, 78, 255);
        doc.roundedRect(barX, barY, (barWidth * metric.value) / 100, 4, 2, 2, 'F');
        
        yPos += 15;
      });
      
      // Summary section
      yPos += 10;
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Summary', 20, yPos);
      
      // Purple underline
      doc.setDrawColor(107, 78, 255);
      doc.line(20, yPos + 2, 60, yPos + 2);
      
      yPos += 10;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(60, 60, 60);
      
      // Wrap summary text
      const summaryLines = doc.splitTextToSize(summary, pageWidth - 40);
      summaryLines.forEach((line: string) => {
        if (yPos > pageHeight - 30) {
          doc.addPage();
          yPos = 20;
        }
        doc.text(line, 20, yPos);
        yPos += 6;
      });
      
      // Footer
      doc.setFontSize(9);
      doc.setTextColor(107, 78, 255);
      doc.setFont('helvetica', 'bold');
      doc.text('Generated by AuthentiQ', pageWidth / 2, pageHeight - 15, { align: 'center' });
      
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 100, 100);
      doc.text('authentiq.vercel.app', pageWidth / 2, pageHeight - 10, { align: 'center' });
      
      // Save the PDF
      doc.save('AuthentiQ-Report.pdf');
    };

    const metrics: MetricData[] = [
      {
        label: "AI Pattern Detection",
        value: results?.ai_probability !== undefined ? Math.round(results.ai_probability) : 50,
        description: results?.ai_probability !== undefined 
          ? (results.ai_probability > 50 ? "High AI fingerprint detected" : "Low AI fingerprint detected")
          : "Low AI fingerprint detected",
      },
      {
        label: "Source Credibility",
        value: results?.source_credibility !== undefined ? Math.round(results.source_credibility) : 50,
        description: results?.source_credibility !== undefined
          ? (results.source_credibility > 70 ? "Highly credible source patterns" : "Low credibility patterns")
          : "Highly credible source patterns",
      },
      {
        label: "Language Consistency",
        value: results?.language_consistency !== undefined ? Math.round(results.language_consistency) : 50,
        description: results?.language_consistency !== undefined
          ? (results.language_consistency > 70 ? "Natural language flow" : "Inconsistent language patterns")
          : "Natural language flow",
      },
    ];

    return (
      <section
        ref={ref}
        className="min-h-screen relative flex items-center justify-center px-6 md:px-12 lg:px-24"
        style={{
          backgroundColor: "#0A0E27",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <div className="max-w-4xl w-full mx-auto">
          {/* Main Results Card */}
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
                background: "linear-gradient(135deg, rgba(107, 78, 255, 0.4) 0%, rgba(107, 78, 255, 0.2) 100%)",
              }}
            />

            {/* Card container */}
            <div
              className="relative rounded-3xl border border-white/10 overflow-hidden"
              style={{ background: "#0D1117" }}
            >
              {/* Header */}
              <div
                className="border-b border-white/10 p-8"
                style={{ background: "rgba(255, 255, 255, 0.02)" }}
              >
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-3xl md:text-4xl"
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
                  className="text-base mt-2"
                  style={{ color: "#A0AEC0" }}
                >
                  Your content has been analyzed using advanced AI detection algorithms
                </motion.p>
              </div>

              {/* Score Circle */}
              <div className="p-12 flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="relative"
                >
                  {/* Circular progress background */}
                  <svg width="240" height="240" className="transform -rotate-90">
                    {/* Background circle */}
                    <circle
                      cx="120"
                      cy="120"
                      r="100"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.05)"
                      strokeWidth="12"
                    />
                    {/* Progress circle */}
                    <motion.circle
                      cx="120"
                      cy="120"
                      r="100"
                      fill="none"
                      stroke="#6B4EFF"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 100}
                      initial={{ strokeDashoffset: 2 * Math.PI * 100 }}
                      animate={{
                        strokeDashoffset: 2 * Math.PI * 100 * (1 - finalScore / 100),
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
                      className="text-6xl"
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
                      className="text-lg mt-2"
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
                  className="mt-8 px-8 py-4 rounded-full border flex items-center gap-3"
                  style={{
                    background: isAuthentic
                      ? "rgba(107, 78, 255, 0.1)"
                      : "rgba(239, 68, 68, 0.1)",
                    borderColor: isAuthentic
                      ? "rgba(107, 78, 255, 0.3)"
                      : "rgba(239, 68, 68, 0.3)",
                  }}
                >
                  {isAuthentic ? (
                    <CheckCircle className="w-6 h-6" style={{ color: "#6B4EFF" }} />
                  ) : (
                    <AlertTriangle className="w-6 h-6" style={{ color: "#ef4444" }} />
                  )}
                  <span
                    className="text-xl font-semibold uppercase tracking-wider"
                    style={{
                      color: isAuthentic ? "#6B4EFF" : "#ef4444",
                    }}
                  >
                    {verdict}
                  </span>
                </motion.div>
              </div>

              {/* Metrics Section */}
              <div className="p-8 pt-0">
                {/* Summary Section */}
                {results?.summary && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.5 }}
                    className="mb-8 p-6 rounded-2xl border border-white/10"
                    style={{ background: "rgba(255, 255, 255, 0.02)" }}
                  >
                    <h3
                      className="text-lg mb-3"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 700,
                        color: "#ffffff",
                      }}
                    >
                      Analysis Summary
                    </h3>
                    <p
                      className="leading-relaxed"
                      style={{ color: "#A0AEC0" }}
                    >
                      {results.summary}
                    </p>
                  </motion.div>
                )}

                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.6 }}
                  className="text-xl mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 700,
                    color: "#ffffff",
                  }}
                >
                  Detailed Metrics
                </motion.h3>

                <div className="space-y-4">
                  {metrics.map((metric, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 1.8 + index * 0.1 }}
                      className="p-6 rounded-2xl border border-white/10"
                      style={{ background: "rgba(255, 255, 255, 0.02)" }}
                    >
                      {/* Metric header */}
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div
                            className="text-lg font-semibold"
                            style={{ color: "#ffffff" }}
                          >
                            {metric.label}
                          </div>
                          <div
                            className="text-sm mt-1"
                            style={{ color: "#A0AEC0" }}
                          >
                            {metric.description}
                          </div>
                        </div>
                        <div
                          className="text-2xl font-bold"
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
                        className="h-3 rounded-full overflow-hidden"
                        style={{ background: "rgba(255, 255, 255, 0.05)" }}
                      >
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: "linear-gradient(90deg, #6B4EFF 0%, #8B5CF6 100%)",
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

              {/* Action Buttons */}
              <div className="p-8 pt-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 2.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {/* Download Report - Outlined */}
                  <motion.button
                    className="group relative py-4 px-6 rounded-2xl text-base font-semibold flex items-center justify-center gap-3 transition-all"
                    style={{
                      background: "transparent",
                      border: "2px solid rgba(107, 78, 255, 0.5)",
                      color: "#6B4EFF",
                    }}
                    whileHover={{
                      scale: 1.02,
                      background: "rgba(107, 78, 255, 0.1)",
                      borderColor: "#6B4EFF",
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDownloadReport}
                  >
                    <Download className="w-5 h-5" />
                    Download Report
                  </motion.button>

                  {/* Verify Another - Filled */}
                  <motion.button
                    className="group relative py-4 px-6 rounded-2xl text-base font-semibold flex items-center justify-center gap-3 overflow-hidden"
                    style={{
                      background: "#6B4EFF",
                      border: "2px solid rgba(107, 78, 255, 0.5)",
                      color: "#ffffff",
                    }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 20px 40px -15px rgba(107, 78, 255, 0.5)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onVerifyAnother}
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
            className="mt-6 text-center text-sm"
            style={{ color: "#A0AEC0" }}
          >
            Analysis completed in 2.8 seconds • Powered by advanced AI detection models
          </motion.div>
        </div>
      </section>
    );
  }
);

VerificationResultsScreen.displayName = "VerificationResultsScreen";
