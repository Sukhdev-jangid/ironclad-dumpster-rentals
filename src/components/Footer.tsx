"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Truck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Book Online", href: "/contact?type=book" },
    { name: "Reviews", href: "/dumpster-rental#reviews" },
    { name: "What We Take", href: "/dumpster-rental#what-we-take" },
    { name: "FAQs", href: "/faq" },
  ];

  const serviceAreas = [
    { name: "Rome (Based Here)", href: "/dumpster-rental#service-areas" },
    { name: "Lindale", href: "/dumpster-rental#service-areas" },
    { name: "Cartersville", href: "/dumpster-rental#service-areas" },
    { name: "Rockmart", href: "/dumpster-rental#service-areas" },
    { name: "Dallas", href: "/dumpster-rental#service-areas" },
    { name: "Calhoun", href: "/dumpster-rental#service-areas" },
    { name: "All Service Areas →", href: "/dumpster-rental#service-areas" },
  ];

  const counties = [
    { name: "Floyd County", href: "/dumpster-rental#service-areas" },
    { name: "Bartow County", href: "/dumpster-rental#service-areas" },
    { name: "Polk County", href: "/dumpster-rental#service-areas" },
    { name: "Gordon County", href: "/dumpster-rental#service-areas" },
    { name: "Chattooga County", href: "/dumpster-rental#service-areas" },
    { name: "Paulding County", href: "/dumpster-rental#service-areas" },
    { name: "Walker County", href: "/dumpster-rental#service-areas" },
  ];

  const tools = [
    { name: "Dumpster Size Quiz", href: "/tools/dumpster-size-quiz" },
    { name: "Roofing Calculator", href: "/tools/roofing-dumpster-calculator" },
  ];

  return (
    <footer className="bg-charcoal text-white pt-16 pb-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center space-x-3">
              <img
                src="/logo.png"
                alt="Ironclad Logo"
                className="w-10 h-10 object-contain rounded"
              />
              <div className="flex flex-col">
                <span className="font-extrabold text-lg leading-none tracking-tight uppercase">
                  Ironclad Dumpster Rental
                </span>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-0.5">
                  Northwest Georgia
                </span>
              </div>
            </Link>
            
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Family-owned roll-off dumpster rentals serving Northwest Georgia since 2018. 
              Three sizes. Same-day delivery based on availability. Transparent pricing. 
              One call and we handle the rest.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href="tel:7065550199"
                className="flex items-center space-x-3 text-zinc-300 hover:text-primary transition-colors text-sm font-semibold"
              >
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>(706) 555-0199 (Call or Text)</span>
              </a>
              <a
                href="mailto:sales@ironcladdumpsterrental.com"
                className="flex items-center space-x-3 text-zinc-300 hover:text-primary transition-colors text-sm font-semibold"
              >
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>sales@ironcladdumpsterrental.com</span>
              </a>
              <div className="flex items-center space-x-3 text-zinc-300 text-sm font-semibold">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>51 E 20th St SW, Rome, GA 30161</span>
              </div>
            </div>
          </div>

          {/* Company Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-white border-l-2 border-primary pl-3">
              Company
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Service Areas */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-white border-l-2 border-primary pl-3">
              Top Service Areas
            </h4>
            <ul className="space-y-2">
              {serviceAreas.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Counties */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-white border-l-2 border-primary pl-3">
              Counties Served
            </h4>
            <ul className="space-y-2">
              {counties.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Hauler & Sub footer */}
        <div className="mt-16 pt-8 border-t border-zinc-800 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Hauler Info */}
          <div className="bg-zinc-900 border border-zinc-800/80 rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start space-x-3">
              <div className="bg-zinc-800 p-2.5 rounded-lg shrink-0 mt-0.5">
                <Truck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h5 className="font-bold text-white text-sm uppercase tracking-wide">
                  Haul Waste? Work With Ironclad.
                </h5>
                <p className="text-zinc-400 text-xs mt-1">
                  Apply to our local hauler network and get steady roll-off routes.
                </p>
              </div>
            </div>
            <Link
              href="/contact?type=hauler"
              className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded text-xs font-black uppercase tracking-widest transition-colors shrink-0"
            >
              Apply Now
            </Link>
          </div>

          {/* Copyrights */}
          <div className="flex flex-col sm:flex-row items-center sm:justify-end gap-4 sm:gap-6 text-xs text-zinc-500 font-medium">
            <span>© {currentYear} Ironclad Dumpster Rental. All rights reserved.</span>
            <div className="flex space-x-4">
              <Link href="/privacy" className="hover:text-zinc-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-zinc-300 transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
