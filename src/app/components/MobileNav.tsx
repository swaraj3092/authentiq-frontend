import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Menu, X, Shield, Home, AlertCircle, Lightbulb, Activity, Info, Sparkles } from "lucide-react";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Home", href: "#hero" },
    { icon: AlertCircle, label: "Problem", href: "#problem" },
    { icon: Lightbulb, label: "Solution", href: "#solution" },
    { icon: Activity, label: "How It Works", href: "#how" },
    { icon: Sparkles, label: "Demo", href: "#demo" },
    { icon: Info, label: "Why It Matters", href: "#why" },
  ];

  return (
    <>
      {/* Mobile Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        style={{
          background: "rgba(13, 17, 23, 0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6" style={{ color: "#6B4EFF" }} />
            <span
              className="text-lg font-bold"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#ffffff",
              }}
            >
              ContentAuth
            </span>
          </div>

          {/* Hamburger Button - 48px touch target */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="relative flex items-center justify-center rounded-xl"
            style={{
              width: "48px",
              height: "48px",
              background: "rgba(107, 78, 255, 0.1)",
              border: "1px solid rgba(107, 78, 255, 0.3)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? (
              <X className="w-6 h-6" style={{ color: "#6B4EFF" }} />
            ) : (
              <Menu className="w-6 h-6" style={{ color: "#6B4EFF" }} />
            )}
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
              style={{
                background: "rgba(10, 14, 39, 0.95)",
                backdropFilter: "blur(8px)",
              }}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 px-6 py-6 overflow-y-auto"
              style={{
                width: "280px",
                background: "#0D1117",
                borderLeft: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {/* Close button */}
              <div className="flex justify-end mb-8">
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center rounded-xl"
                  style={{
                    width: "48px",
                    height: "48px",
                    background: "rgba(107, 78, 255, 0.1)",
                    border: "1px solid rgba(107, 78, 255, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X className="w-6 h-6" style={{ color: "#6B4EFF" }} />
                </motion.button>
              </div>

              {/* Navigation Items */}
              <nav className="space-y-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 px-4 rounded-xl transition-all"
                    style={{
                      height: "56px",
                      background: "rgba(255, 255, 255, 0.02)",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                      color: "#A0AEC0",
                      textDecoration: "none",
                    }}
                    whileHover={{
                      background: "rgba(107, 78, 255, 0.1)",
                      borderColor: "rgba(107, 78, 255, 0.3)",
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <item.icon className="w-5 h-5" style={{ color: "#6B4EFF" }} />
                    <span className="font-semibold">{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              {/* CTA Button */}
              <motion.a
                href="#demo"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center justify-center rounded-xl mt-8 font-bold"
                style={{
                  height: "56px",
                  background: "#6B4EFF",
                  border: "1px solid rgba(107, 78, 255, 0.5)",
                  color: "#ffffff",
                  textDecoration: "none",
                }}
                whileTap={{ scale: 0.98 }}
              >
                Try Verifier
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
