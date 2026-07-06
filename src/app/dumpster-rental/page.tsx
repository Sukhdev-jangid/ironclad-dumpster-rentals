"use client";

import Link from "next/link";
import { Check, X, Star, MapPin, Truck, ChevronRight } from "lucide-react";

export default function DumpsterRental() {
  const sizes = [
    {
      name: "15 Yard Dumpster",
      dimensions: "12.5' L × 7' W × 5' H",
      weightLimit: "2 Tons (4,000 lbs) Included",
      description: "Perfect for homeowners tackling smaller residential cleanups, landscaping, or light remodel jobs.",
      bestFor: [
        "Single-room cleanouts (bedroom, kitchen)",
        "Garage or attic decuttering",
        "Small deck removals (~250 sq ft)",
        "Yard waste, branches, and soil cleanups",
      ],
      priceLink: "/contact?type=book&size=15",
    },
    {
      name: "20 Yard Dumpster",
      dimensions: "14' L × 7' W × 5.5' H",
      weightLimit: "3 Tons (6,000 lbs) Included",
      description: "The perfect middle-ground option for larger residential jobs or light commercial construction debris.",
      bestFor: [
        "Full basement or multi-room cleanouts",
        "Kitchen or bath remodeling waste",
        "Carpet and flooring tear-outs for whole houses",
        "Roofing shingle removal (~1,500 to 2,000 sq ft)",
      ],
      priceLink: "/contact?type=book&size=20",
    },
    {
      name: "30 Yard Dumpster",
      dimensions: "22' L × 7.5' W × 6' H",
      weightLimit: "4 Tons (8,000 lbs) Included",
      description: "Our largest container, built for heavy debris, estate cleanouts, and commercial construction projects.",
      bestFor: [
        "Whole-home estate cleanouts",
        "Large-scale commercial construction & demolition",
        "Multiple layers of roofing shingles or architectural tear-offs",
        "Siding, window, or door replacements for entire structures",
      ],
      priceLink: "/contact?type=book&size=30",
    },
  ];

  const counties = [
    { name: "Floyd County", cities: "Rome, Lindale" },
    { name: "Bartow County", cities: "Cartersville, Adairsville, Emerson, Euharlee" },
    { name: "Polk County", cities: "Rockmart, Aragon, Cedartown" },
    { name: "Gordon County", cities: "Calhoun" },
    { name: "Chattooga County", cities: "Summerville, Trion, Menlo" },
    { name: "Paulding County", cities: "Dallas, Hiram" },
    { name: "Walker County", cities: "Lafayette" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Header Hero */}
      <section className="bg-charcoal text-white py-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(211,47,47,0.1),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left space-y-4">
          <div className="text-xs font-black text-primary uppercase tracking-widest">
            OUR CONTAINERS
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            Dumpster Rentals & Pricing
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Choose from our three roll-off sizes. All rentals include a standard 14-day duration, 
            local delivery, final pickup, and set weight allowance. No hidden admin fees.
          </p>
        </div>
      </section>

      {/* 2. Detailed Sizing Cards */}
      <section className="bg-white py-20 text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {sizes.map((size, index) => (
            <div
              key={size.name}
              className={`flex flex-col lg:flex-row gap-12 items-stretch border border-zinc-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow p-8 bg-zinc-50/20 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Graphic Placeholder representation */}
              <div className="lg:w-5/12 bg-zinc-900 rounded-xl p-8 flex flex-col justify-between text-white relative min-h-[320px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(211,47,47,0.15),transparent_45%)]" />
                <div className="space-y-4 relative z-10">
                  <span className="text-xs font-black text-primary uppercase tracking-widest block">
                    {size.dimensions}
                  </span>
                  <h2 className="text-3xl font-black uppercase tracking-tight">{size.name}</h2>
                  <p className="text-zinc-400 text-sm leading-relaxed">{size.description}</p>
                </div>

                {/* 3D-styled SVG container representation */}
                <div className="my-6 flex justify-center items-center relative z-10">
                  <div className="w-64 h-24 relative transform -skew-x-12 bg-primary/80 border-b-8 border-primary-hover flex items-center justify-center text-white font-black text-xl rounded shadow-inner">
                    <span className="skew-x-12 transform uppercase tracking-widest">{size.name.split(" ")[0]} YARD</span>
                  </div>
                </div>

                <div className="border-t border-zinc-800 pt-4 flex justify-between items-center relative z-10 text-xs font-bold text-zinc-400">
                  <span>Weight Limit:</span>
                  <span className="text-white uppercase tracking-wider">{size.weightLimit}</span>
                </div>
              </div>

              {/* Specs & Bullet list */}
              <div className="lg:w-7/12 flex flex-col justify-between py-2">
                <div className="space-y-6">
                  <h3 className="text-lg font-black uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-3">
                    Best Suited For
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {size.bestFor.map((item) => (
                      <li key={item} className="flex items-start space-x-3 text-sm text-zinc-600 font-medium">
                        <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <Link
                    href={size.priceLink}
                    className="flex-1 bg-primary hover:bg-primary-hover text-white text-center py-4 rounded text-xs font-black uppercase tracking-widest transition-colors shadow-md shadow-primary/10"
                  >
                    Get Staged Quote
                  </Link>
                  <a
                    href="tel:7065550199"
                    className="flex-1 border border-zinc-300 hover:border-zinc-800 text-zinc-800 text-center py-4 rounded text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Call (706) 555-0199
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. What Goes In & What Doesn't grid */}
      <section id="what-we-take" className="bg-zinc-50 py-20 text-zinc-900 border-t border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-black text-primary uppercase tracking-widest block">
              MATERIAL GUIDELINES
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              Accepted vs. Prohibited Waste
            </h2>
            <p className="text-zinc-600 text-sm leading-relaxed">
              Dumping rules protect local Georgia landfills. Please check this guide before discarding materials.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Accepted Grid */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-8 space-y-6 shadow-sm">
              <h3 className="text-lg font-black uppercase tracking-wider text-emerald-700 border-b border-zinc-100 pb-4 flex items-center space-x-2">
                <Check className="w-6 h-6 text-emerald-600" />
                <span>Accepted Materials</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <h4 className="font-bold text-zinc-800 uppercase tracking-wide text-xs">Household Junk</h4>
                  <p className="text-zinc-500 text-xs mt-1">Furniture, old boxes, clothes, paper products, tools.</p>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-800 uppercase tracking-wide text-xs">Construction Scrap</h4>
                  <p className="text-zinc-500 text-xs mt-1">Drywall, wood offcuts, floorboards, tiling, glass panels.</p>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-800 uppercase tracking-wide text-xs">Yard Debris</h4>
                  <p className="text-zinc-500 text-xs mt-1">Sticks, brush piles, dry logs, grass bags, shrub clippings.</p>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-800 uppercase tracking-wide text-xs">Masonry Materials</h4>
                  <p className="text-zinc-500 text-xs mt-1">Concrete bricks, natural stone pavers, gravel chunks.</p>
                </div>
              </div>
            </div>

            {/* Prohibited Grid */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-8 space-y-6 shadow-sm">
              <h3 className="text-lg font-black uppercase tracking-wider text-primary border-b border-zinc-100 pb-4 flex items-center space-x-2">
                <X className="w-6 h-6 text-primary" />
                <span>Prohibited Materials</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <h4 className="font-bold text-zinc-800 uppercase tracking-wide text-xs">Toxic Chemicals</h4>
                  <p className="text-zinc-500 text-xs mt-1">Pesticides, batteries, pool chemicals, hazardous solvents.</p>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-800 uppercase tracking-wide text-xs">Wet Paint & Oils</h4>
                  <p className="text-zinc-500 text-xs mt-1">Liquid paint, motor oil, gasoline cans, wood stains.</p>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-800 uppercase tracking-wide text-xs">Tires & Rims</h4>
                  <p className="text-zinc-500 text-xs mt-1">Car/truck tires are refused by local county landfills.</p>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-800 uppercase tracking-wide text-xs">Freon Appliances</h4>
                  <p className="text-zinc-500 text-xs mt-1">Freezers or AC components containing coolant chemicals.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Serving Area Section */}
      <section id="service-areas" className="bg-white py-20 text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-black text-primary uppercase tracking-widest block">
              DELIVERY REGIONS
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              Northwest Georgia Coverage Map
            </h2>
            <p className="text-zinc-600 text-sm leading-relaxed">
              We deploy roll-off dumpsters right to driveways and construction spots across these Georgia counties.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {counties.map((county) => (
              <div
                key={county.name}
                className="border border-zinc-200 rounded-xl p-5 hover:border-zinc-400 transition-colors bg-zinc-50/30 space-y-3"
              >
                <div className="flex items-center space-x-2 text-primary font-extrabold text-sm uppercase tracking-wide">
                  <MapPin className="w-4 h-4" />
                  <span>{county.name}</span>
                </div>
                <p className="text-zinc-500 text-xs font-medium leading-relaxed">
                  Serving: {county.cities}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="font-bold text-base uppercase tracking-wide">Outside Our Core Counties?</h4>
              <p className="text-zinc-400 text-xs font-medium">
                We regularly coordinate extended haul drop-offs. Get in touch to schedule.
              </p>
            </div>
            <Link
              href="/contact?type=quote"
              className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded text-xs font-black uppercase tracking-wider transition-colors shrink-0"
            >
              Get Custom Quote →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Customer reviews section */}
      <section id="reviews" className="bg-zinc-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-black text-primary uppercase tracking-widest block">
              TESTIMONIALS
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              Georgia Proud. 5-Star Reviews.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-xl space-y-4">
              <div className="flex text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-zinc-300 text-xs leading-relaxed italic">
                "Daniel made booking the 30-yard dumpster effortless. He set it down right where we requested. 
                They picked it up early once we called. Excellent local company."
              </p>
              <div className="text-xs font-bold text-white uppercase tracking-wider pt-2 border-t border-zinc-900">
                Greg S., Cartersville
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-xl space-y-4">
              <div className="flex text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-zinc-300 text-xs leading-relaxed italic">
                "We spent the spring cleaning out a tenant property. Ironclad Dumpster Rental got us a bin 
                the next day. Price was exactly as quoted, no administrative surprises."
              </p>
              <div className="text-xs font-bold text-white uppercase tracking-wider pt-2 border-t border-zinc-900">
                Amanda W., Lindale
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-xl space-y-4">
              <div className="flex text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-zinc-300 text-xs leading-relaxed italic">
                "Very professional operators. They placed plywood sheets under the dumpster rollers 
                to ensure our concrete driveway stayed protected. Highly recommend."
              </p>
              <div className="text-xs font-bold text-white uppercase tracking-wider pt-2 border-t border-zinc-900">
                Marcus L., Rome
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. final CTA */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-3xl font-black uppercase tracking-tight">
            Schedule Your Local Container Drop-off
          </h2>
          <p className="text-zinc-100 text-sm max-w-md mx-auto leading-relaxed">
            Same-day delivery is based on current inventory levels. Get your online quote booked in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/contact?type=book"
              className="w-full sm:w-auto bg-white hover:bg-zinc-100 text-primary text-xs font-black tracking-widest uppercase px-8 py-4 rounded transition-all shadow-md"
            >
              Order Online Now
            </Link>
            <a
              href="tel:7065550199"
              className="w-full sm:w-auto border-2 border-white hover:bg-white hover:text-primary text-white text-xs font-black tracking-widest uppercase px-8 py-4 rounded transition-all"
            >
              Call (706) 555-0199
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
