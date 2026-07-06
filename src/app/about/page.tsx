"use client";

import Link from "next/link";
import { CheckCircle, Users, Award, Shield, Phone, ArrowRight } from "lucide-react";

export default function About() {
  const values = [
    {
      title: "Local Accountability",
      desc: "We live and work here in Rome, GA. When you call us, you're calling a neighbor, not a distant call center operator.",
      icon: Users,
    },
    {
      title: "Reliability & Speed",
      desc: "When we promise a container on Tuesday morning, we deliver on Tuesday morning. We prioritize your scheduling timelines.",
      icon: Award,
    },
    {
      title: "100% Upfront Pricing",
      desc: "No admin fees, fuel surcharges, or hidden delivery costs. Our quotes cover delivery, pickup, rental period, and weight limits.",
      icon: Shield,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Page Hero */}
      <section className="bg-charcoal text-white py-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(211,47,47,0.1),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left space-y-4">
          <div className="text-xs font-black text-primary uppercase tracking-widest">
            COMPANY STORY
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            About Ironclad Dumpster Rental
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Family-owned and locally operated. Delivering driveway-safe roll-off containers across Northwest Georgia since 2018.
          </p>
        </div>
      </section>

      {/* 2. Core Story */}
      <section className="py-20 text-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-800">
              A Family Business Built on Doing It Right
            </h2>
            <p className="text-zinc-650 text-sm sm:text-base leading-relaxed">
              We started our business in 2018 with a single truck, three containers, and a simple commitment: 
              be honest about pricing and deliver on time. As local Georgia home remodelers ourselves, 
              we were tired of getting hit with unexpected fuel fees and waiting days for a dumpster swap.
            </p>
            <p className="text-zinc-655 text-sm sm:text-base leading-relaxed">
              Today, Ironclad Dumpster Rental operates a fleet of heavy-duty trucks serving residential, commercial, 
              and industrial jobs. While we have grown, our core focus remains exactly the same: 
              providing transparent, driveway-safe dumpster rentals with top-tier service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-zinc-200">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="space-y-3">
                  <div className="bg-red-50 p-2.5 rounded-lg w-fit text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base uppercase tracking-wide text-zinc-800">{v.title}</h3>
                  <p className="text-zinc-500 text-xs leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CTA Divider */}
      <section className="bg-zinc-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(211,47,47,0.08),transparent_50%)]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-black text-primary uppercase tracking-widest">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              Need a Container for Your Next Project?
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We cover Floyd, Bartow, Polk, Gordon, Chattooga, Paulding, and Walker counties. 
              Talk to our dispatcher to find the perfect dumpster size.
            </p>
          </div>

          <div className="space-y-4 bg-zinc-950 border border-zinc-850 p-6 rounded-xl">
            <div className="flex items-center space-x-3">
              <div className="bg-zinc-900 p-2.5 rounded-full text-primary shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                  DISPATCH LINE
                </div>
                <a href="tel:7065550199" className="text-lg font-black text-white hover:underline">
                  (706) 555-0199
                </a>
              </div>
            </div>
            <Link
              href="/contact?type=book"
              className="block w-full text-center bg-primary hover:bg-primary-hover text-white text-xs font-black tracking-widest uppercase py-3.5 rounded transition-colors"
            >
              Book Container Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
