import { motion, useScroll, useTransform } from "motion/react";
import { AnimatedShield } from "./components/AnimatedShield";
import { ScrollIndicator } from "./components/ScrollIndicator";
import { GridBackground } from "./components/GridBackground";
import { ProblemSection } from "./components/ProblemSection";
import { SolutionSection } from "./components/SolutionSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { LiveDemoSection } from "./components/LiveDemoSection";
import { WhyItMattersSection } from "./components/WhyItMattersSection";
import { CTAFinaleSection } from "./components/CTAFinaleSection";
import { Footer } from "./components/Footer";
import { VerificationInputScreen } from "./components/VerificationInputScreen";
import { VerificationResultsScreen } from "./components/VerificationResultsScreen";
import { MobileApp } from "./components/MobileApp";
import { useRef, useState, useEffect } from "react";
import { FloatingOrbs } from "./components/FloatingOrbs";

export default function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const heroRef = useRef<HTMLElement>(null);
  const verificationSectionRef = useRef(null);
  const resultsSectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  // Smooth scroll to verification section
  const scrollToVerification = () => {
    verificationSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  // Handle analysis completion
  const handleAnalysisComplete = (results: any) => {
    setAnalysisResults(results);
    // Small delay to ensure state updates before scrolling
    setTimeout(() => {
      resultsSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  };

  // Handle verify another
  const handleVerifyAnother = () => {
    // Clear results
    setAnalysisResults(null);
    
    // Scroll to verification section
    verificationSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
    
    // Clear textarea and focus it
    setTimeout(() => {
      if (verificationSectionRef.current && 'clearAndFocus' in verificationSectionRef.current) {
        (verificationSectionRef.current as any).clearAndFocus();
      }
    }, 500);
  };

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Ensure page starts at top on load/refresh
  useEffect(() => {
    // Scroll to top immediately
    window.scrollTo(0, 0);
    
    // Also reset scroll position on history navigation
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  // Render mobile version on small screens
  if (isMobile) {
    return <MobileApp />;
  }

  return (
    <div 
      className="relative"
      style={{ 
        backgroundColor: "#0A0E27",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
      }}
    >
      {/* Global floating orbs background */}
      <FloatingOrbs />

      {/* Hero Section - Full Screen */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center overflow-hidden" style={{ paddingBottom: "80px", position: "relative" }}>
        {/* Animated grid background with parallax */}
        <motion.div style={{ y }} className="opacity-40">
          <GridBackground />
        </motion.div>

        {/* Content */}
        <motion.div 
          style={{ opacity, scale }}
          className="relative z-10 text-center px-6 md:px-12 max-w-6xl mx-auto"
        >
          {/* Shield icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-12"
          >
            <AnimatedShield />
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-[1.1]"
            style={{ 
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            Truth in the
            <br />
            <span 
              style={{ 
                backgroundImage: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #6B4EFF 100%)",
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
            className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
            style={{ color: "#A0AEC0" }}
          >
            Instantly verify whether text or images are AI-generated or manipulated.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <motion.button
              className="group relative rounded-2xl text-lg overflow-hidden"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                color: "#ffffff",
                background: "#6B4EFF",
                border: "none",
                cursor: "pointer",
                paddingLeft: "48px",
                paddingRight: "48px",
                height: "64px",
                boxShadow: "0 8px 32px rgba(107, 78, 255, 0.4), 0 4px 16px rgba(107, 78, 255, 0.3)",
              }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 12px 48px rgba(107, 78, 255, 0.6), 0 6px 24px rgba(107, 78, 255, 0.4)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToVerification}
            >
              {/* Glow on hover */}
              <motion.div
                className="absolute -inset-2 rounded-2xl blur-2xl opacity-0 group-hover:opacity-70"
                style={{
                  background: "#6B4EFF",
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Button shine effect */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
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
              <span className="relative text-xl">Verify Now</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <ScrollIndicator />
      </section>

      {/* Section 2 - The Problem */}
      <ProblemSection />

      {/* Section 3 - Our Solution */}
      <SolutionSection />

      {/* Section 4 - How It Works */}
      <HowItWorksSection />

      {/* Section 5 - Live Demo */}
      <LiveDemoSection />

      {/* Section 5.5 - Verification Input Screen */}
      <VerificationInputScreen ref={verificationSectionRef} onAnalyze={handleAnalysisComplete} />

      {/* Section 5.6 - Verification Results Screen */}
      <VerificationResultsScreen ref={resultsSectionRef} results={analysisResults} onVerifyAnother={handleVerifyAnother} />

      {/* Section 6 - Why It Matters */}
      <WhyItMattersSection />

      {/* Section 7 - CTA Finale */}
      <CTAFinaleSection onTryVerifier={scrollToVerification} />

      {/* Footer */}
      <Footer />
    </div>
  );
}