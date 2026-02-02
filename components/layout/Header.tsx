"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, Play, Brain, HelpCircle, Ticket, Camera, Compass } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/usa/journey", label: "Journey", icon: Play },
    { href: "/usa/activities/quiz", label: "Quiz", icon: HelpCircle },
    { href: "/usa/activities/memory", label: "Memory Game", icon: Brain },
    { href: "/usa/activities/ticket", label: "Ticket Sim", icon: Ticket },
    { href: "/usa/activities/then-vs-now", label: "Then vs Now", icon: Camera },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-parchment/90 backdrop-blur-md border-b border-gold-accent/30 shadow-sm">
      {/* Animated top border */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-accent to-transparent animate-border-flow" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, var(--burgundy) 0px, var(--burgundy) 1px, transparent 1px, transparent 20px)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="relative w-11 h-11 rounded-full bg-gradient-to-br from-burgundy to-burgundy-dark flex items-center justify-center shadow-vintage"
            >
              {/* Glowing ring on hover */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-gold-accent/50 opacity-0 group-hover:opacity-100"
                initial={false}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-sepia-light font-display font-bold text-lg">
                R
              </span>
              {/* Small compass indicator */}
              <motion.div
                className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-gold-accent rounded-full flex items-center justify-center shadow-md"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Compass size={10} className="text-burgundy" />
              </motion.div>
            </motion.div>
            <div className="hidden sm:block">
              <h1 className="font-display text-lg md:text-xl font-bold text-burgundy leading-tight group-hover:text-burgundy-dark transition-colors">
                El Filibust-Tour-ismo
              </h1>
              <div className="flex items-center gap-1.5">
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-gold-accent"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <p className="text-xs text-gold-accent">
                  Rizal&apos;s American Journey
                </p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative px-4 py-2 font-body text-sm transition-all duration-300 rounded-lg ${
                    isActive(link.href)
                      ? "text-burgundy font-semibold bg-burgundy/5"
                      : "text-sepia-dark hover:text-burgundy hover:bg-gold-accent/10"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Icon size={14} className={`transition-transform group-hover:scale-110 ${isActive(link.href) ? "text-gold-accent" : ""}`} />
                    {link.label}
                  </span>
                  {isActive(link.href) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-gold-accent via-burgundy to-gold-accent rounded-full"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  {/* Hover sparkle */}
                  <motion.span
                    className="absolute top-1 right-1 w-1 h-1 bg-gold-accent rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ scale: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity, delay: index * 0.1 }}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-sepia-dark hover:text-burgundy"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-parchment border-t border-gold-accent/20 overflow-hidden"
          >
            <nav className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive(link.href)
                        ? "bg-burgundy/10 text-burgundy font-semibold"
                        : "text-sepia-dark hover:bg-sepia-light"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
