"use client";

import Link from "next/link";
import { Wrench, HelpCircle, ArrowRight, HelpCircle as HelpIcon, Layers, Landmark } from "lucide-react";

export default function ToolsHub() {
  const tools = [
    {
      title: "Dumpster Size Quiz",
      subtitle: "Estimate Item Volumes & Weights",
      desc: "Tap individual items like sofas, tables, mattresses, and drywall sheets. Watch our virtual dumpster fill in real time to calculate your required container volume and estimated weight.",
      href: "/tools/dumpster-size-quiz",
      badge: "Free Tool",
      action: "Take Quiz",
    },
    {
      title: "Roofing Dumpster Calculator",
      subtitle: "Estimate Shingle Removal Weight",
      desc: "Enter your home square footage or roof squares count, pick shingle types, and calculate the total tonnage weight. Avoid dumpster weight overage fees beforehand.",
      href: "/tools/roofing-dumpster-calculator",
      badge: "Free Tool",
      action: "Estimate Weight",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      {/* Page Hero */}
      <section className="bg-charcoal text-white py-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(211,47,47,0.1),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left space-y-4">
          <div className="text-xs font-black text-primary uppercase tracking-widest flex items-center justify-center lg:justify-start space-x-2">
            <Wrench className="w-3.5 h-3.5" />
            <span>ESTIMATOR TOOLS</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            Free Waste & Volume Tools
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Planning a remodel, home cleanout, or roofing tear-off? 
            Use our free calculators to find the perfect dumpster size and plan your budget accurately.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {tools.map((tool) => (
            <div
              key={tool.title}
              className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <span className="bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full absolute top-6 right-6">
                {tool.badge}
              </span>
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-black text-xl uppercase tracking-wide text-zinc-800">{tool.title}</h3>
                  <h4 className="text-xs text-zinc-500 font-bold uppercase tracking-wider">{tool.subtitle}</h4>
                </div>
                <p className="text-zinc-650 text-sm leading-relaxed">{tool.desc}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-200">
                <Link
                  href={tool.href}
                  className="inline-flex items-center space-x-2 bg-zinc-900 hover:bg-primary text-white text-xs font-black uppercase tracking-widest px-6 py-3.5 rounded transition-colors group"
                >
                  <span>{tool.action}</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Informative Callout */}
      <section className="bg-zinc-900 text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-4">
          <HelpCircle className="w-8 h-8 text-primary mx-auto" />
          <h2 className="text-xl font-bold uppercase tracking-wide">Still Unsure What You Need?</h2>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Our numbers are estimators based on average material densities. If you have non-standard item dimensions, 
            heavy concrete, or specialized industrial debris, please call us to discuss.
          </p>
          <a
            href="tel:7065550199"
            className="inline-block text-primary hover:underline text-xs font-black uppercase tracking-widest pt-2"
          >
            Call Dispatch at (706) 555-0199 →
          </a>
        </div>
      </section>
    </div>
  );
}
