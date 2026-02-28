import { motion } from "motion/react";

export function Footer() {
  return (
    <footer 
      className="relative border-t border-white/10 px-6 md:px-12 lg:px-24 py-12"
      style={{ backgroundColor: "#0B0B0F" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 
              className="text-2xl mb-2"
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
            </h3>
            <p className="text-sm" style={{ color: "rgba(255, 255, 255, 0.5)" }}>
              Truth in the Age of AI
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 
              className="text-sm uppercase tracking-wider mb-4"
              style={{ color: "rgba(255, 255, 255, 0.7)" }}
            >
              Product
            </h4>
            <ul className="space-y-2">
              {["Features", "How It Works", "Pricing", "API"].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-sm hover:text-[#6B4EFF] transition-colors"
                    style={{ color: "rgba(255, 255, 255, 0.6)" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 
              className="text-sm uppercase tracking-wider mb-4"
              style={{ color: "rgba(255, 255, 255, 0.7)" }}
            >
              Connect
            </h4>
            <ul className="space-y-2">
              {["GitHub", "Twitter", "Discord", "Contact"].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-sm hover:text-[#6B4EFF] transition-colors"
                    style={{ color: "rgba(255, 255, 255, 0.6)" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div 
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-sm" style={{ color: "rgba(255, 255, 255, 0.4)" }}>
            © 2026 Content Authenticity Verifier. A Hackathon Project.
          </p>
          <div className="flex gap-6">
            <a 
              href="#" 
              className="text-sm hover:text-[#6B4EFF] transition-colors"
              style={{ color: "rgba(255, 255, 255, 0.4)" }}
            >
              Privacy
            </a>
            <a 
              href="#" 
              className="text-sm hover:text-[#6B4EFF] transition-colors"
              style={{ color: "rgba(255, 255, 255, 0.4)" }}
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}