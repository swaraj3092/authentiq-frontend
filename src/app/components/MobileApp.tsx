import { MobileNav } from "./MobileNav";
import { MobileHeroSection } from "./MobileHeroSection";
import { MobileResultsSection } from "./MobileResultsSection";
import { useEffect } from "react";

export function MobileApp() {
  // Ensure page starts at top on load/refresh
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      className="relative"
      style={{
        backgroundColor: "#0A0E27",
        fontFamily: "'Inter', sans-serif",
        maxWidth: "390px",
        margin: "0 auto",
        minHeight: "100vh",
      }}
    >
      {/* Mobile Navigation */}
      <MobileNav />

      {/* Mobile Hero Section */}
      <MobileHeroSection />

      {/* Mobile Results Section */}
      <MobileResultsSection />

      {/* Footer */}
      <footer
        className="px-6 py-8 text-center border-t"
        style={{
          background: "#0D1117",
          borderColor: "rgba(255, 255, 255, 0.1)",
        }}
      >
        <div
          className="text-lg mb-2"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            color: "#6B4EFF",
          }}
        >
          ContentAuth
        </div>
        <p className="text-sm mb-4" style={{ color: "#A0AEC0" }}>
          Verify content authenticity with AI
        </p>
        <div className="text-xs" style={{ color: "#A0AEC0" }}>
          © 2026 ContentAuth. All rights reserved.
        </div>
      </footer>
    </div>
  );
}