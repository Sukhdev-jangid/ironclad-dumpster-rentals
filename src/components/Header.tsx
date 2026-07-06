"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Calendar, ChevronDown, Wrench } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showToolsDropdown, setShowToolsDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setIsOpen(false);
    setShowToolsDropdown(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Dumpsters", href: "/dumpster-rental" },
    { name: "About Us", href: "/about" },
    { name: "FAQs", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  const toolLinks = [
    { name: "Dumpster Size Quiz", href: "/tools/dumpster-size-quiz", desc: "Find the right size for your junk" },
    { name: "Roofing Calculator", href: "/tools/roofing-dumpster-calculator", desc: "Calculate shingle weight & dumpsters" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-charcoal/95 shadow-lg backdrop-blur-md py-3"
          : "bg-charcoal py-5"
      } text-white`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <img
              src="/logo.png"
              alt="Ironclad Logo"
              className="w-10 h-10 object-contain rounded transform group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg leading-none tracking-tight uppercase">
                Ironclad Dumpster Rental
              </span>
              <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest mt-0.5">
                Northwest Georgia
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              // If we are on Home, wait, "Dumpsters" should check sublinks too
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-semibold tracking-wide uppercase transition-colors hover:text-primary ${
                    isActive ? "text-primary font-bold" : "text-zinc-100"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Tools Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowToolsDropdown(true)}
              onMouseLeave={() => setShowToolsDropdown(false)}
            >
              <button
                className={`flex items-center space-x-1 px-4 py-2 rounded-md text-sm font-semibold tracking-wide uppercase transition-colors hover:text-primary ${
                  pathname.startsWith("/tools") ? "text-primary" : "text-zinc-100"
                }`}
              >
                <span>Tools</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showToolsDropdown && (
                <div className="absolute right-0 mt-0 w-80 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center space-x-2">
                    <Wrench className="w-3.5 h-3.5 text-primary" />
                    <span>Free Calculators</span>
                  </div>
                  {toolLinks.map((tool) => (
                    <Link
                      key={tool.name}
                      href={tool.href}
                      className="block px-4 py-3 hover:bg-zinc-800 transition-colors"
                    >
                      <div className="text-sm font-bold text-white uppercase tracking-wide">
                        {tool.name}
                      </div>
                      <div className="text-xs text-zinc-400 mt-0.5">
                        {tool.desc}
                      </div>
                    </Link>
                  ))}
                  <div className="px-4 py-2 mt-1 bg-charcoal text-center">
                    <Link
                      href="/tools"
                      className="text-xs font-bold text-primary hover:underline uppercase tracking-wider"
                    >
                      View All Tools →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Right Phone & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:7065550199"
              className="flex items-center space-x-2 text-zinc-100 hover:text-primary transition-colors text-sm font-bold"
            >
              <div className="bg-zinc-800 p-2 rounded-full">
                <Phone className="w-4 h-4 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-zinc-400 font-bold uppercase leading-none tracking-widest">
                  CALL OR TEXT US
                </span>
                <span className="text-sm leading-tight">(706) 555-0199</span>
              </div>
            </a>
            <Link
              href="/contact?type=book"
              className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded text-xs font-black tracking-widest uppercase transition-all duration-200 shadow-md hover:shadow-primary/20 flex items-center space-x-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK ONLINE</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-3 lg:hidden">
            <a
              href="tel:7065550199"
              className="bg-zinc-800 p-2 rounded-full text-primary hover:bg-zinc-700 transition-colors"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-zinc-800 p-2 rounded text-zinc-100 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 top-[60px] bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed right-0 top-[60px] h-[calc(100vh-60px)] w-80 bg-zinc-950 z-50 border-l border-zinc-800 transform transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 space-y-6 flex flex-col h-full overflow-y-auto">
          {/* Nav Links */}
          <div className="space-y-4">
            <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-2">
              NAVIGATION
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-base font-bold uppercase tracking-wider text-zinc-100 hover:text-primary transition-colors py-2"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Tools Submenu */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-800 pb-2">
              FREE TOOLS
            </div>
            {toolLinks.map((tool) => (
              <Link
                key={tool.name}
                href={tool.href}
                className="block hover:bg-zinc-900 p-2 rounded transition-colors"
              >
                <div className="text-sm font-bold text-white uppercase tracking-wide">
                  {tool.name}
                </div>
                <div className="text-xs text-zinc-400 mt-0.5">{tool.desc}</div>
              </Link>
            ))}
            <Link
              href="/tools"
              className="block text-xs font-bold text-primary hover:underline uppercase tracking-widest pt-1"
            >
              All Tools & Calculators →
            </Link>
          </div>

          {/* Spacer to push CTAs to bottom */}
          <div className="flex-grow" />

          {/* Call and Book CTA */}
          <div className="space-y-3 pt-6 border-t border-zinc-800">
            <a
              href="tel:7065550199"
              className="flex items-center justify-center space-x-2 bg-zinc-900 border border-zinc-800 text-white py-3 rounded text-sm font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>CALL (706) 555-0199</span>
            </a>
            <Link
              href="/contact?type=book"
              className="flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white py-3 rounded text-sm font-black uppercase tracking-widest transition-colors shadow-lg shadow-primary/10"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK DUMPSTER ONLINE</span>
            </Link>
            <div className="text-center text-[10px] text-zinc-500 font-medium">
              Family-Owned & Local since 2018
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
