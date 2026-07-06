"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Search,
  Star,
  ShieldCheck,
  Clock,
  ThumbsUp,
  UserCheck,
  ArrowRight,
  Info,
} from "lucide-react";

// List of covered zip codes mapped to cities
const ZIP_CODE_DATABASE: { [key: string]: string } = {
  "30161": "Rome",
  "30165": "Rome",
  "30147": "Lindale",
  "30120": "Cartersville",
  "30121": "Cartersville",
  "30103": "Adairsville",
  "30137": "Emerson",
  "30145": "Euharlee",
  "30153": "Rockmart",
  "30104": "Aragon",
  "30125": "Cedartown",
  "30701": "Calhoun",
  "30747": "Summerville",
  "30753": "Trion",
  "30731": "Menlo",
  "30132": "Dallas",
  "30157": "Dallas",
  "30141": "Hiram",
  "30728": "Lafayette",
};

const TESTIMONIALS = [
  {
    name: "Thomas G.",
    role: "Homeowner, Rome",
    stars: 5,
    text: "They provided a dumpster the very next day, just as promised. The staff was extremely professional, showed up right on time, and made the whole process easy. I trust them to do what they say, when they say it. Highly recommend.",
  },
  {
    name: "Sarah M.",
    role: "Contractor, Cartersville",
    stars: 5,
    text: "I would highly recommend Ironclad! We ordered the 30 yard, filled it up the first day and asked for another one and Daniel made it happen. These guys are very personable and professional. Will be using them again in the future!",
  },
  {
    name: "James K.",
    role: "Builder, Dallas",
    stars: 5,
    text: "Always my go-to for house clean outs and new construction projects! Thank you for always being on time every time!",
  },
  {
    name: "Linda R.",
    role: "Homeowner, Rockmart",
    stars: 5,
    text: "We spent the spring on a fairly big home clean out project. Ironclad Dumpster Rental was a huge time saver. Made it so much easier. Really appreciate the fast, friendly, easy to schedule service they offer.",
  },
];

export default function Home() {
  // Zip Code Validator State
  const [zipCode, setZipCode] = useState("");
  const [zipResult, setZipResult] = useState<{
    status: "idle" | "success" | "fail";
    message: string;
  }>({ status: "idle", message: "" });

  // Waste Tab State
  const [activeWasteTab, setActiveWasteTab] = useState<"accepted" | "prohibited">("accepted");

  // Testimonials Slider State
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanZip = zipCode.trim();
    if (!cleanZip) return;

    if (ZIP_CODE_DATABASE[cleanZip]) {
      setZipResult({
        status: "success",
        message: `Yes! We deliver to ${ZIP_CODE_DATABASE[cleanZip]} (${cleanZip}). Same-day drop-offs are available!`,
      });
    } else {
      setZipResult({
        status: "fail",
        message: "We don't deliver standard online orders to this zip code, but we may still accommodate you. Call us!",
      });
    }
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative bg-charcoal text-white py-24 lg:py-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(211,47,47,0.15),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(21c,21c,21c,0.8),transparent_50%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-block bg-primary/10 border border-primary/30 text-primary text-xs font-black tracking-widest uppercase px-3 py-1.5 rounded-full">
              LOCAL FAMILY-OWNED ROLL-OFFS
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-none">
              Reliable Roll-Offs. <br />
              <span className="text-primary">Georgia Tough.</span>
            </h1>
            <p className="text-zinc-300 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Ironclad Dumpster Rental delivers 15, 20, and 30 yard dumpsters across Northwest Georgia. 
              Same-day delivery based on availability. 14-day rentals included. One call, we handle the rest.
            </p>

            {/* Badges / Trust Info */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-bold text-zinc-400">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span>4.9 STARS · 462 REVIEWS</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 hidden sm:block" />
              <div>LICENSED & INSURED</div>
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 hidden sm:block" />
              <div>TRANSPARENT PRICING</div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/contact?type=book"
                className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white text-sm font-black tracking-widest uppercase px-8 py-4 rounded shadow-lg shadow-primary/20 transition-all duration-200 text-center flex items-center justify-center space-x-2"
              >
                <span>Book Your Dumpster</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:7065550199"
                className="w-full sm:w-auto border border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-white text-sm font-bold uppercase tracking-wider px-8 py-4 rounded transition-colors text-center"
              >
                Call (706) 555-0199
              </a>
            </div>
          </div>

          {/* Interactive Zip Code Checker Widget */}
          <div className="lg:col-span-5">
            <div className="bg-zinc-900/90 border border-zinc-800 p-8 rounded-xl shadow-2xl backdrop-blur-sm space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-black uppercase tracking-wider text-white flex items-center space-x-2">
                  <Search className="w-5 h-5 text-primary" />
                  <span>Check Your Delivery Area</span>
                </h3>
                <p className="text-xs text-zinc-400">
                  Enter your zip code below to see if we deliver to your neighborhood instantly.
                </p>
              </div>

              <form onSubmit={handleZipCheck} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 5-digit Zip"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value.replace(/\D/g, "").slice(0, 5))}
                  className="bg-zinc-950 border border-zinc-800 focus:border-primary rounded px-4 py-3 text-white text-sm outline-none flex-1 transition-colors"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-hover text-white px-6 rounded text-xs font-black uppercase tracking-wider transition-colors shrink-0"
                >
                  Check
                </button>
              </form>

              {zipResult.status === "success" && (
                <div className="bg-success-green/10 border border-success-green/30 text-emerald-400 p-4 rounded text-xs leading-relaxed flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-green shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block uppercase tracking-wider text-white">We Deliver Here!</span>
                    {zipResult.message}
                  </div>
                </div>
              )}

              {zipResult.status === "fail" && (
                <div className="bg-warning-bg/10 border border-warning-text/30 text-amber-300 p-4 rounded text-xs leading-relaxed flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-warning-text shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block uppercase tracking-wider text-white">Service Check Required</span>
                    {zipResult.message}
                  </div>
                </div>
              )}

              <div className="text-[11px] text-zinc-500 font-semibold border-t border-zinc-800 pt-4 flex items-center justify-between">
                <span>Direct service in Rome, Cartersville, Dallas</span>
                <Link href="/dumpster-rental#service-areas" className="text-primary hover:underline">
                  View Map →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Sizes Grid Section */}
      <section className="bg-zinc-50 py-24 text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-black text-primary uppercase tracking-widest block">
              DUMPSTER OPTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              Three Sizes. Flat-Rate Pricing.
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              We deliver roll-off container rentals with included delivery, pickup, and a set tonnage weight limit. 
              Find the perfect match for your cleanout or build project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 15 Yard */}
            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-md flex flex-col group hover:shadow-xl transition-all duration-300">
              <div className="bg-zinc-900 p-6 flex flex-col justify-between h-48 relative text-white">
                <span className="bg-primary/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full absolute top-6 right-6">
                  LIGHT DEBRIS
                </span>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black uppercase tracking-wide">15 Yard</h3>
                  <p className="text-xs text-zinc-400">12.5' L × 7' W × 5' H</p>
                </div>
                <div className="font-extrabold text-sm text-zinc-300">Includes 2 Tons Allowance</div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <ul className="space-y-3 text-sm text-zinc-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Single-room cleanouts</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Small remodel projects</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Yard cleanups & brush removal</span>
                  </li>
                </ul>
                <Link
                  href="/contact?type=book&size=15"
                  className="block w-full bg-zinc-900 text-white hover:bg-primary text-center py-3.5 rounded text-xs font-black tracking-widest uppercase transition-colors"
                >
                  Get Pricing
                </Link>
              </div>
            </div>

            {/* 20 Yard */}
            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-md flex flex-col group hover:shadow-xl transition-all duration-300">
              <div className="bg-zinc-900 p-6 flex flex-col justify-between h-48 relative text-white">
                <span className="bg-primary/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full absolute top-6 right-6">
                  MOST POPULAR
                </span>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black uppercase tracking-wide">20 Yard</h3>
                  <p className="text-xs text-zinc-400">14' L × 7' W × 5.5' H</p>
                </div>
                <div className="font-extrabold text-sm text-zinc-300">Includes 3 Tons Allowance</div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <ul className="space-y-3 text-sm text-zinc-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Basement & garage cleanouts</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Deck removals & flooring tear-out</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Medium bathroom/kitchen remodels</span>
                  </li>
                </ul>
                <Link
                  href="/contact?type=book&size=20"
                  className="block w-full bg-zinc-900 text-white hover:bg-primary text-center py-3.5 rounded text-xs font-black tracking-widest uppercase transition-colors"
                >
                  Get Pricing
                </Link>
              </div>
            </div>

            {/* 30 Yard */}
            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-md flex flex-col group hover:shadow-xl transition-all duration-300">
              <div className="bg-zinc-900 p-6 flex flex-col justify-between h-48 relative text-white">
                <span className="bg-primary/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full absolute top-6 right-6">
                  MAX VALUE
                </span>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black uppercase tracking-wide">30 Yard</h3>
                  <p className="text-xs text-zinc-400">22' L × 7.5' W × 6' H</p>
                </div>
                <div className="font-extrabold text-sm text-zinc-300">Includes 4 Tons Allowance</div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <ul className="space-y-3 text-sm text-zinc-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Whole-house estate cleanouts</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Roofing tear-offs & commercial jobs</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Major remodeling construction debris</span>
                  </li>
                </ul>
                <Link
                  href="/contact?type=book&size=30"
                  className="block w-full bg-zinc-900 text-white hover:bg-primary text-center py-3.5 rounded text-xs font-black tracking-widest uppercase transition-colors"
                >
                  Get Pricing
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-8 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center lg:text-left">
              <h4 className="font-bold text-lg uppercase tracking-wide">Not Sure What Size You Need?</h4>
              <p className="text-zinc-400 text-sm font-medium">
                Try our interactive tools to estimate shingle weights or calculate total item volumes.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <Link
                href="/tools/dumpster-size-quiz"
                className="bg-primary hover:bg-primary-hover text-white text-center py-3 px-6 rounded text-xs font-black uppercase tracking-wider transition-colors"
              >
                Dumpster Size Quiz
              </Link>
              <Link
                href="/tools/roofing-dumpster-calculator"
                className="bg-zinc-800 hover:bg-zinc-700 text-white text-center py-3 px-6 rounded text-xs font-black uppercase tracking-wider transition-colors border border-zinc-700"
              >
                Roofing Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Ironclad Difference Section */}
      <section className="bg-white py-24 text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-black text-primary uppercase tracking-widest block">
              SERVICE VALUE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              The Ironclad Difference
            </h2>
            <p className="text-zinc-650 text-sm sm:text-base leading-relaxed">
              We make dumpster rental stress-free. Here's how we back up our name with premium customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border border-zinc-200 rounded-xl p-6 space-y-4 hover:shadow-md transition-shadow">
              <div className="bg-red-50 p-3 rounded-lg w-fit text-primary">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg uppercase tracking-wide">Same-Day Drop-offs</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Got a sudden project overflow? We offer fast delivery depending on inventory, so your work doesn't stop.
              </p>
            </div>

            <div className="border border-zinc-200 rounded-xl p-6 space-y-4 hover:shadow-md transition-shadow">
              <div className="bg-red-50 p-3 rounded-lg w-fit text-primary">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg uppercase tracking-wide">Real People Answer</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                No automated robot phone menus. When you call us, you speak directly with our local Northwest Georgia crew.
              </p>
            </div>

            <div className="border border-zinc-200 rounded-xl p-6 space-y-4 hover:shadow-md transition-shadow">
              <div className="bg-red-50 p-3 rounded-lg w-fit text-primary">
                <ThumbsUp className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg uppercase tracking-wide">Flexible Scheduling</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                All containers come with a generous 14-day rental. Need it longer? Give us a call, and we'll work with you.
              </p>
            </div>

            <div className="border border-zinc-200 rounded-xl p-6 space-y-4 hover:shadow-md transition-shadow">
              <div className="bg-red-50 p-3 rounded-lg w-fit text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg uppercase tracking-wide">No Hidden Surprises</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Our pricing matches our word. Our rates include delivery, haul-away, disposal limits, and taxes upfront.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Three-Step Process */}
      <section className="bg-zinc-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(211,47,47,0.08),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-black text-primary uppercase tracking-widest block">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              Three Steps to a Clear Space
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="space-y-4 relative text-center md:text-left">
              <div className="text-primary font-black text-6xl select-none leading-none">01</div>
              <h3 className="font-bold text-xl uppercase tracking-wide">Book Your Slot</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Book online in minutes or call our friendly crew. We'll set the delivery day and confirm the drop-off spot.
              </p>
            </div>

            <div className="space-y-4 relative text-center md:text-left">
              <div className="text-primary font-black text-6xl select-none leading-none">02</div>
              <h3 className="font-bold text-xl uppercase tracking-wide">Load It Up</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Our trucks roll in and carefully drop the container. Keep it for up to 14 days and fill it on your own timeline.
              </p>
            </div>

            <div className="space-y-4 relative text-center md:text-left">
              <div className="text-primary font-black text-6xl select-none leading-none">03</div>
              <h3 className="font-bold text-xl uppercase tracking-wide">We Haul It Away</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Once full, give us a ring or request pickup online. We'll show up, load it onto the truck, and sweep the spot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Accepted vs Prohibited Waste Guide */}
      <section className="bg-white py-24 text-zinc-900 border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-black text-primary uppercase tracking-widest block">
              JUNK GUIDE
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              What Goes In. What Doesn't.
            </h2>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Most construction and household cleanout items are completely fine. Review our guidelines before you throw.
            </p>
          </div>

          {/* Toggle Tab Buttons */}
          <div className="flex justify-center p-1 bg-zinc-100 rounded-full max-w-sm mx-auto">
            <button
              onClick={() => setActiveWasteTab("accepted")}
              className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-full transition-all ${
                activeWasteTab === "accepted" ? "bg-primary text-white shadow" : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              Accepted Items
            </button>
            <button
              onClick={() => setActiveWasteTab("prohibited")}
              className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-full transition-all ${
                activeWasteTab === "prohibited" ? "bg-primary text-white shadow" : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              Prohibited Items
            </button>
          </div>

          {/* Tab Content */}
          <div className="border border-zinc-200 rounded-xl p-8 bg-zinc-50/50">
            {activeWasteTab === "accepted" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-zinc-800 uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span>Household Junk</span>
                  </h4>
                  <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                    Furniture, old appliances, clothes, bags, toys, cardboards, and general house clutter.
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-zinc-800 uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span>Construction Debris</span>
                  </h4>
                  <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                    Drywall, wood panels, tiles, flooring, siding, shingles, metals, and scrap plastics.
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-zinc-800 uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span>Yard Cleanup Materials</span>
                  </h4>
                  <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                    Tree limbs, brush, leaves, grass clippings, weeds, compost, and general landscaping wood.
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-zinc-800 uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span>Masonry & Soils</span>
                  </h4>
                  <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                    Concrete blocks, bricks, clay shingles, fill dirt, gravel, and sand (weight limits apply).
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-primary uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span>Hazardous Chemicals</span>
                  </h4>
                  <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                    Pool chemicals, pesticides, weed killers, motor oils, liquid solvents, and toxic cleaners.
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-primary uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span>Wet Paint & Lacquers</span>
                  </h4>
                  <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                    Cans of wet house paints, wood stains, floor lacquers, varnishes, or wet sealants.
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-primary uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span>Tires & Tires on Rims</span>
                  </h4>
                  <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                    Automotive tires, truck tires, rubber tracks. Landfills refuse these items outright.
                  </p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-primary uppercase tracking-wider flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span>Refrigerants & Freon</span>
                  </h4>
                  <p className="text-zinc-600 text-xs leading-relaxed pl-4">
                    Refrigerators, commercial chest freezers, portable air conditioners containing active coolant gases.
                  </p>
                </div>
              </div>
            )}
            <div className="mt-8 pt-6 border-t border-zinc-200 text-center text-xs text-zinc-500 font-semibold flex items-center justify-center space-x-2">
              <Info className="w-4 h-4 text-primary shrink-0" />
              <span>Not sure about an item? Give our crew a quick call at (706) 555-0199.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="bg-zinc-50 py-24 text-zinc-900 border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-black text-primary uppercase tracking-widest block">
              REVIEWS
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              What Our Customers Say
            </h2>
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-8 shadow-sm relative min-h-[250px] flex flex-col justify-between">
            <div className="absolute top-6 left-6 text-primary/10 font-serif text-8xl leading-none select-none">
              “
            </div>

            <div className="space-y-4 relative z-10">
              <div className="flex space-x-1">
                {[...Array(TESTIMONIALS[currentTestimonial].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-zinc-700 text-sm sm:text-base leading-relaxed font-medium italic">
                {TESTIMONIALS[currentTestimonial].text}
              </p>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-zinc-100 mt-6">
              <div>
                <h4 className="font-bold text-zinc-900 text-sm uppercase tracking-wide">
                  {TESTIMONIALS[currentTestimonial].name}
                </h4>
                <p className="text-zinc-500 text-xs">{TESTIMONIALS[currentTestimonial].role}</p>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={prevTestimonial}
                  className="bg-zinc-100 hover:bg-zinc-200 p-2.5 rounded-full text-zinc-700 transition-colors"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="bg-zinc-100 hover:bg-zinc-200 p-2.5 rounded-full text-zinc-700 transition-colors"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA / Booking Section */}
      <section className="bg-charcoal text-white py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(211,47,47,0.12),transparent_60%)]" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
            Ready to Clear the Clutter?
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            Book online in under a minute or call us. We deliver standard sizing across Northwest Georgia. 
            No surprises, transparent flat rates.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact?type=book"
              className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white text-xs font-black tracking-widest uppercase px-8 py-4 rounded transition-colors shadow-lg shadow-primary/20"
            >
              Book Your Dumpster Now
            </Link>
            <a
              href="tel:7065550199"
              className="w-full sm:w-auto border border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest px-8 py-4 rounded transition-colors"
            >
              Call (706) 555-0199
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
