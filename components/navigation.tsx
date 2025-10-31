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
              About Us
            </Link>
            <div className="relative group">
              <button className="text-foreground hover:text-secondary transition">
                Services
              </button>

              {/* ---------- 2-column dropdown ---------- */}
              <div
                className="absolute left-0 mt-0 w-[32rem] bg-card border border-border rounded-lg shadow-lg 
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                  transition-all z-50 p-4"
              >
                <div className="grid grid-cols-2 gap-x-6">
                  {/* ── COLUMN 1 ── */}
                  <div className="space-y-4">
                    {/* Core Infrastructure */}
                    <div>
                      <p className="font-medium text-sm text-accent mb-1">
                        Core Infrastructure
                      </p>
                      <Link
                        href="/services/infrastructure"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Digital Infrastructure
                      </Link>
                      <Link
                        href="/services/infrastructure-solutions"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Infrastructure Solutions
                      </Link>
                      <Link
                        href="/services/storage"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Storage Solutions
                      </Link>
                    </div>

                    {/* Security & Networking */}
                    <div>
                      <p className="font-medium text-sm text-accent mb-1">
                        Security & Networking
                      </p>
                      <Link
                        href="/services/information-security"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Information Security
                      </Link>
                      <Link
                        href="/services/network-solutions"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Network Solutions
                      </Link>
                      <Link
                        href="/services/security-surveillance"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Security & Surveillance
                      </Link>
                    </div>

                    {/* Cloud & Managed Services */}
                    <div>
                      <p className="font-medium text-sm text-accent mb-1">
                        Cloud & Managed Services
                      </p>
                      <Link
                        href="/services/cloud-solutions"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Cloud Solutions
                      </Link>
                      <Link
                        href="/services/managed-services"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Managed Services
                      </Link>
                    </div>
                  </div>

                  {/* ── COLUMN 2 ── */}
                  <div className="space-y-4">
                    {/* Smart & Automation */}
                    <div>
                      <p className="font-medium text-sm text-accent mb-1">
                        Smart & Automation
                      </p>
                      <Link
                        href="/services/elv-automation"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        ELV & Automation
                      </Link>
                      <Link
                        href="/services/automation"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Automation
                      </Link>
                      <Link
                        href="/services/iot"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        IoT
                      </Link>
                      <Link
                        href="/services/smart-parking"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Smart Parking
                      </Link>
                    </div>

                    {/* Telecom & AV */}
                    <div>
                      <p className="font-medium text-sm text-accent mb-1">
                        Telecom & AV
                      </p>
                      <Link
                        href="/services/telecommunication"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Telecommunication
                      </Link>
                      <Link
                        href="/services/audio-visual"
                        onClick={handleNavClick}
                        className="block px-3 py-1.5 hover:bg-muted text-sm"
                      >
                        Audio Visual System
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Link
              href="/projects"
              onClick={handleNavClick}
              className="text-foreground hover:text-secondary transition"
            >
              Projects
            </Link>

            <Link
              href="/products"
              onClick={handleNavClick}
              className="text-foreground hover:text-secondary transition"
            >
              Products
            </Link>
            <Link
              href="/partners"
              onClick={handleNavClick}
              className="text-foreground hover:text-secondary transition"
            >
              Partners
            </Link>
            <Link
              href="/news"
              onClick={handleNavClick}
              className="text-foreground hover:text-secondary transition"
            >
              News & Events
            </Link>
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
