"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Home, Compass, BarChart2, Sun, Moon } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", icon: <Home size={16} /> },
  { href: "/sandbox", label: "Sandbox", icon: <Compass size={16} /> },
  { href: "/dashboard", label: "Dashboard", icon: <BarChart2 size={16} /> },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const isLight = localStorage.getItem("theme") === "light";
    if (isLight) {
      setIsDark(false);
      document.documentElement.classList.add("light");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark ? "dark" : "light";
    setIsDark(!isDark);
    if (newTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
    localStorage.setItem("theme", newTheme);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-surface-border bg-surface/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center">
            <span className="text-xl font-extrabold font-[family-name:var(--font-poppins)] text-accent-gold text-glow-gold transition-all duration-300 group-hover:brightness-125">
              Visual
            </span>
            <span className="text-xl font-extrabold font-[family-name:var(--font-poppins)] text-accent-indigo text-glow-indigo transition-all duration-300 group-hover:brightness-125">
              Math
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-accent-teal"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/[0.04]"
                }`}
              >
                <span className="text-xs">{link.icon}</span>
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-accent-teal"
                    style={{
                      boxShadow: "0 0 8px rgba(94,234,212,0.6)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          
          {/* Desktop Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="ml-2 relative flex items-center justify-center p-2 rounded-full border border-surface-border bg-black/20 hover:bg-black/40 transition-colors"
            title="Toggle theme"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 0 : 180, scale: isDark ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="absolute"
            >
              <Moon size={16} className="text-accent-indigo" />
            </motion.div>
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? -180 : 0, scale: isDark ? 0 : 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="absolute"
            >
              <Sun size={16} className="text-accent-gold" />
            </motion.div>
            {/* Invisible placeholder to maintain size */}
            <div className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1 p-2"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-5 bg-text-secondary"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block h-0.5 w-5 bg-text-secondary"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block h-0.5 w-5 bg-text-secondary"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-surface-border bg-surface/80 backdrop-blur-xl"
        >
          <div className="flex flex-col gap-1 px-4 py-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-accent-teal bg-accent-teal/10"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/[0.04]"
                  }`}
                >
                  <span>{link.icon}</span>
                  {link.label}
                </Link>
              );
            })}
            
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="mt-2 flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-white/[0.04] transition-all duration-200"
            >
              <span>{isDark ? <Sun size={16} /> : <Moon size={16} />}</span>
              Switch to {isDark ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
