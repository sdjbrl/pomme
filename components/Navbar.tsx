"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Store", href: "/catalogue" },
  { label: "Phone", href: "/category/phones" },
  { label: "Book", href: "/category/laptops" },
  { label: "Tab", href: "/category/tablets" },
  { label: "Watch", href: "/category/watches" },
  { label: "Audio", href: "/category/audio" },
  { label: "Support", href: "/support" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled
            ? "rgba(255,255,255,0.85)"
            : "rgba(255,255,255,0.72)",
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
          borderBottom: scrolled ? "1px solid #d2d2d7" : "none",
        }}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      >
        <nav
          className="max-w-[1200px] mx-auto px-6 h-[44px] flex items-center justify-between"
          aria-label="Navigation principale"
        >
          {/* Logo */}
          <Link
            href="/"
            className="text-[#1d1d1f] font-semibold text-lg tracking-tight hover:opacity-70 transition-opacity duration-200 min-w-[44px] flex items-center"
            aria-label="Pomme - Accueil"
          >
            Pomme
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-6" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[#1d1d1f] text-[13px] hover:opacity-60 transition-opacity duration-200 whitespace-nowrap"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/catalogue"
              className="hidden lg:flex items-center justify-center w-[44px] h-[44px] text-[#1d1d1f] hover:opacity-60 transition-opacity duration-200"
              aria-label="Panier"
            >
              <ShoppingBag size={18} />
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden flex items-center justify-center w-[44px] h-[44px] text-[#1d1d1f]"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-white pt-[44px]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          >
            <nav
              className="flex flex-col px-6 pt-8 gap-2"
              aria-label="Menu mobile"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.3,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    className="block text-[#1d1d1f] text-2xl font-semibold tracking-tight py-3 border-b border-[#d2d2d7] hover:opacity-60 transition-opacity duration-200"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
