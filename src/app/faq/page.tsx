"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, HelpCircle, Phone, ArrowRight } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    q: "How long is the standard rental period?",
    a: "All our roll-off dumpsters come with a generous 14-day rental duration included in the flat rate. If you finish your project early, simply call us or request pickup online. If you need it longer, you can easily extend your rental for a low flat fee of $10 per day.",
  },
  {
    q: "What is included in the flat-rate price?",
    a: "Our flat rates cover the entire service: delivery, final pickup, the 14-day rental period, local Georgia landfill disposal fees, and a set weight allowance. The allowance is 2 tons (4,000 lbs) for 15 Yard, 3 tons (6,000 lbs) for 20 Yard, and 4 tons (8,000 lbs) for 30 Yard containers.",
  },
  {
    q: "Can I put shingles or concrete in the dumpster?",
    a: "Yes! Construction materials like roof shingles, drywall, tiles, concrete blocks, and brick are completely fine. However, because masonry and shingles are extremely dense, please use our Roofing Calculator to check estimated weights or call us to ensure you stay within weight limits.",
  },
  {
    q: "How much notice is needed to schedule a delivery?",
    a: "We frequently offer same-day or next-day container drop-offs depending on our inventory. To guarantee delivery at your preferred time, we suggest booking 24 to 48 hours in advance. Builders can schedule standing swaps.",
  },
  {
    q: "Do I need to be home for the delivery or pickup?",
    a: "No, you do not need to be present! As long as our delivery path is clear of parked cars, gates, or low tree limbs, our drivers can safely roll the container off. You can provide placement instructions (e.g., 'right side of driveway, on plywood') when scheduling.",
  },
  {
    q: "What happens if I go over the weight allowance?",
    a: "If the final weight at the local landfill scale exceeds your container's limit, a flat overage rate of $75 per ton is charged. We are 100% transparent and will provide the official county landfill ticket receipt.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      {/* Page Hero */}
      <section className="bg-charcoal text-white py-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(211,47,47,0.1),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left space-y-4">
          <div className="text-xs font-black text-primary uppercase tracking-widest flex items-center justify-center lg:justify-start space-x-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>CUSTOMER Q&A</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Got questions about weight limits, driveway protection, or county regulations? 
            Check our answers below or give Rome dispatch a ring.
          </p>
        </div>
      </section>

      {/* Accordion list */}
      <section className="py-20 max-w-3xl mx-auto px-4 sm:px-6 w-full">
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-zinc-200 rounded-xl overflow-hidden shadow-sm hover:border-zinc-300 transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 bg-zinc-50/50 hover:bg-zinc-50 flex items-center justify-between text-left select-none"
                >
                  <span className="font-extrabold text-sm uppercase tracking-wide text-zinc-800">
                    {faq.q}
                  </span>
                  <span className="text-primary shrink-0 ml-4">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 py-5 bg-white border-t border-zinc-100 text-sm text-zinc-655 leading-relaxed font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-zinc-900 text-white py-16 text-center border-t border-zinc-850">
        <div className="max-w-2xl mx-auto px-4 space-y-4">
          <h2 className="text-xl font-bold uppercase tracking-wide">Still Have Questions?</h2>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Our dispatch line is open Monday through Saturday. We are happy to help calculate weights or coordinate locations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <Link
              href="/contact?type=quote"
              className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded text-xs font-black uppercase tracking-widest transition-colors shadow shadow-primary/10"
            >
              Email Dispatch
            </Link>
            <a
              href="tel:7065550199"
              className="w-full sm:w-auto border border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-white px-6 py-3 rounded text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Call (706) 555-0199
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
