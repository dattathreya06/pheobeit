"use client";

import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href");
    if (href?.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <div className="w-50 h-35 relative">
              <Image
                src="/images/Phoebe IT -Logo-nobg.png"
                alt="Phoebe IT logo"
                fill
                className="object-contain"
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              onClick={handleNavClick}
              className="text-foreground hover:text-secondary transition"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={handleNavClick}
              className="text-foreground hover:text-secondary transition"
            >
              About
            </Link>
            <div className="relative group">
              <button className="text-foreground hover:text-secondary transition">
                Services
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  href="/services/infrastructure"
                  onClick={handleNavClick}
                  className="block px-4 py-2 hover:bg-muted rounded-t-lg"
                >
                  Infrastructure
                </Link>
                <Link
                  href="/services/cybersecurity"
                  onClick={handleNavClick}
                  className="block px-4 py-2 hover:bg-muted"
                >
                  Cybersecurity
                </Link>
                <Link
                  href="/services/storage"
                  onClick={handleNavClick}
                  className="block px-4 py-2 hover:bg-muted rounded-b-lg"
                >
                  Storage & Data
                </Link>
              </div>
            </div>
            <Link
              href="/contact"
              onClick={handleNavClick}
              className="px-4 py-2 bg-gradient-to-r from-secondary to-accent text-primary-foreground rounded-lg hover:opacity-90 transition"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              onClick={handleNavClick}
              className="block px-4 py-2 hover:bg-muted rounded"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={handleNavClick}
              className="block px-4 py-2 hover:bg-muted rounded"
            >
              About
            </Link>
            <Link
              href="/services/infrastructure"
              onClick={handleNavClick}
              className="block px-4 py-2 hover:bg-muted rounded"
            >
              Infrastructure
            </Link>
            <Link
              href="/services/cybersecurity"
              onClick={handleNavClick}
              className="block px-4 py-2 hover:bg-muted rounded"
            >
              Cybersecurity
            </Link>
            <Link
              href="/services/storage"
              onClick={handleNavClick}
              className="block px-4 py-2 hover:bg-muted rounded"
            >
              Storage & Data
            </Link>
            <Link
              href="/contact"
              onClick={handleNavClick}
              className="block px-4 py-2 bg-gradient-to-r from-secondary to-accent text-primary-foreground rounded"
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
