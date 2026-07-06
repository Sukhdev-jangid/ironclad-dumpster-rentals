"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowRight, Phone, RefreshCw, Layers } from "lucide-react";

interface QuizItem {
  id: string;
  name: string;
  emoji: string;
  volume: number; // in cubic yards
  weight: number; // in lbs
}

const ITEMS: { [key: string]: QuizItem[] } = {
  "Living Room": [
    { id: "sofa", name: "Sofa (3-Seat)", emoji: "🛋️", volume: 2.0, weight: 150 },
    { id: "loveseat", name: "Love Seat", emoji: "🛋️", volume: 1.5, weight: 100 },
    { id: "recliner", name: "Recliner Chair", emoji: "🪑", volume: 1.0, weight: 80 },
    { id: "coffee_table", name: "Coffee Table", emoji: "🪵", volume: 0.5, weight: 50 },
    { id: "bookshelf", name: "Large Bookshelf", emoji: "📚", volume: 1.2, weight: 90 },
  ],
  "Bedroom & Office": [
    { id: "mattress_k", name: "King Mattress", emoji: "🛏️", volume: 2.0, weight: 80 },
    { id: "boxspring_k", name: "King Box Spring", emoji: "🛏️", volume: 2.0, weight: 70 },
    { id: "mattress_q", name: "Queen Mattress", emoji: "🛏️", volume: 1.5, weight: 65 },
    { id: "dresser", name: "Large Dresser", emoji: "🪵", volume: 1.5, weight: 120 },
    { id: "office_desk", name: "Office Desk", emoji: "💻", volume: 1.0, weight: 80 },
  ],
  "Appliances / Kitchen": [
    { id: "fridge", name: "Refrigerator", emoji: "❄️", volume: 2.2, weight: 250 },
    { id: "washer_dryer", name: "Washer or Dryer", emoji: "🧺", volume: 1.0, weight: 150 },
    { id: "dishwasher", name: "Dishwasher", emoji: "🍽️", volume: 0.8, weight: 95 },
    { id: "dining_table", name: "Dining Table", emoji: "🍽️", volume: 1.5, weight: 100 },
    { id: "dining_chair", name: "Dining Chair", emoji: "🪑", volume: 0.3, weight: 20 },
  ],
  "Construction / Reno": [
    { id: "drywall", name: "Drywall (Sheet)", emoji: "🧱", volume: 0.2, weight: 55 },
    { id: "wood_pallet", name: "Wood Pallet", emoji: "🪵", volume: 0.4, weight: 40 },
    { id: "carpet_roll", name: "Carpet (Roll)", emoji: "🧵", volume: 1.0, weight: 90 },
    { id: "concrete_wb", name: "Concrete (Barrow)", emoji: "🧱", volume: 0.5, weight: 450 },
    { id: "shingle_bundle", name: "Shingle Bundle", emoji: "🏠", volume: 0.1, weight: 75 },
  ],
};

export default function DumpsterSizeQuiz() {
  const [activeTab, setActiveTab] = useState("Living Room");
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      const currentQty = prev[itemId] || 0;
      const nextQty = Math.max(0, currentQty + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const resetQuiz = () => {
    setCart({});
  };

  // Find all items present in the cart
  const cartItemsDetails = Object.keys(cart).map((id) => {
    // Find the item definition
    let found: QuizItem | undefined;
    for (const cat of Object.keys(ITEMS)) {
      const match = ITEMS[cat].find((i) => i.id === id);
      if (match) {
        found = match;
        break;
      }
    }
    return {
      item: found!,
      qty: cart[id],
    };
  });

  const totalVolume = cartItemsDetails.reduce((sum, entry) => sum + entry.item.volume * entry.qty, 0);
  const totalWeight = cartItemsDetails.reduce((sum, entry) => sum + entry.item.weight * entry.qty, 0);
  const totalItemsCount = cartItemsDetails.reduce((sum, entry) => sum + entry.qty, 0);
  const totalTons = totalWeight / 2000;

  // Recommendation logic
  let recommendedSize = "15 Yard";
  let maxVolume = 15;
  let maxWeight = 4000; // 2 Tons

  if (totalVolume > 20 || totalWeight > 6000) {
    recommendedSize = "30 Yard";
    maxVolume = 30;
    maxWeight = 8000; // 4 Tons
  } else if (totalVolume > 15 || totalWeight > 4000) {
    recommendedSize = "20 Yard";
    maxVolume = 20;
    maxWeight = 6000; // 3 Tons
  }

  const isOverLimit = totalVolume > 30 || totalWeight > 8000;

  // Calculate percentage of recommended dumpster filled
  const volumePercentage = totalVolume ? Math.min(100, Math.round((totalVolume / maxVolume) * 100)) : 0;
  const weightPercentage = totalWeight ? Math.min(100, Math.round((totalWeight / maxWeight) * 100)) : 0;

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      {/* Page Hero */}
      <section className="bg-charcoal text-white py-12 relative border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(211,47,47,0.1),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left space-y-3">
          <div className="text-xs font-black text-primary uppercase tracking-widest flex items-center justify-center lg:justify-start space-x-2">
            <span>DUMPSTER SIZE QUIZ</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
            What’s Going In Your Dumpster?
          </h1>
          <p className="text-zinc-300 text-sm max-w-xl leading-relaxed">
            Tap items to add them. Watch the dumpster fill up in real time. 
            We will estimate your total volume, total weight, and suggest the best roll-off container.
          </p>
        </div>
      </section>

      {/* Main split layout for Quiz */}
      <section className="flex-1 py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Virtual Dumpster Visualizer */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div className="bg-zinc-950 text-white border border-zinc-850 p-6 rounded-2xl shadow-xl flex flex-col justify-between min-h-[460px]">
            
            {/* Visualizer Header */}
            <div className="flex justify-between items-center border-b border-zinc-850 pb-4">
              <div>
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">
                  RECOMMENDED SIZE
                </span>
                <span className="text-xl font-black text-primary uppercase tracking-wider">
                  {isOverLimit ? "Multiple Dumpsters Needed" : `${recommendedSize} Dumpster`}
                </span>
              </div>
              {totalItemsCount > 0 && (
                <button
                  onClick={resetQuiz}
                  className="text-zinc-400 hover:text-white flex items-center space-x-1 text-xs font-bold uppercase transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Interactive Dumpster Shape Visual */}
            <div className="my-8 flex-1 flex flex-col justify-center items-center relative">
              {totalItemsCount === 0 ? (
                <div className="text-center text-zinc-500 text-xs font-medium py-12">
                  Select items below to fill the container.
                </div>
              ) : (
                <div className="w-full max-w-xs space-y-6">
                  {/* Dumpster wireframe mock */}
                  <div className="relative w-64 h-36 mx-auto bg-zinc-900 border border-zinc-800 rounded shadow-inner overflow-hidden flex items-end">
                    
                    {/* Fill Level Liquid Effect */}
                    <div
                      style={{ height: `${volumePercentage}%` }}
                      className="absolute inset-x-0 bottom-0 bg-success-green transition-all duration-500 ease-out opacity-80 flex items-center justify-center"
                    >
                      <span className="text-[10px] font-black text-white uppercase tracking-wider drop-shadow">
                        {volumePercentage}% Vol
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center text-xs font-black uppercase tracking-widest text-zinc-400 pointer-events-none select-none">
                      {isOverLimit ? "OVERLOADED" : `${recommendedSize}`}
                    </div>
                  </div>

                  {/* Visual warning */}
                  {isOverLimit && (
                    <div className="bg-primary/10 border border-primary/20 text-primary p-3 rounded text-center text-xs font-bold uppercase">
                      ⚠️ Limit Exceeded: Recommend Splitting Load
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Capacity status meters */}
            <div className="space-y-4 border-t border-zinc-850 pt-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-zinc-400">
                  <span>VOLUME CAPACITY ({totalVolume.toFixed(1)} / {maxVolume} YD³)</span>
                  <span>{volumePercentage}%</span>
                </div>
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${volumePercentage}%` }}
                    className="h-full bg-success-green transition-all duration-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-zinc-400">
                  <span>WEIGHT CAPACITY ({totalWeight.toFixed(0)} / {maxWeight} LBS)</span>
                  <span>{weightPercentage}%</span>
                </div>
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${weightPercentage}%` }}
                    className="h-full bg-primary transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Statistics dashboard and list of added items */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-center">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block">
                Est. Weight
              </span>
              <span className="text-xl font-black text-zinc-850 mt-1 block">
                {totalWeight.toFixed(0)} lbs
              </span>
            </div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-center">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block">
                Est. Volume
              </span>
              <span className="text-xl font-black text-zinc-850 mt-1 block">
                {totalVolume.toFixed(1)} yd³
              </span>
            </div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-center">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block">
                Total Items
              </span>
              <span className="text-xl font-black text-zinc-850 mt-1 block">
                {totalItemsCount}
              </span>
            </div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-center">
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block">
                Est. Tons
              </span>
              <span className="text-xl font-black text-zinc-850 mt-1 block">
                {totalTons.toFixed(2)} Tons
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-bold text-sm uppercase tracking-wide">
                Ready to Lock in Your Order?
              </h3>
              <p className="text-xs text-zinc-500">
                Proceed to booking with your custom estimated load metrics.
              </p>
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <Link
                href={`/contact?type=book&size=${recommendedSize.split(" ")[0]}`}
                className="flex-1 sm:flex-none bg-primary hover:bg-primary-hover text-white text-center px-5 py-3 rounded text-xs font-black uppercase tracking-wider transition-colors shadow shadow-primary/10"
              >
                Book This Size
              </Link>
              <a
                href="tel:7065550199"
                className="flex-1 sm:flex-none border border-zinc-300 hover:border-zinc-800 text-zinc-800 text-center px-5 py-3 rounded text-xs font-bold uppercase tracking-wider transition-colors bg-white"
              >
                Call to Confirm
              </a>
            </div>
          </div>

          {/* Item Selector Pills and Grid */}
          <div className="space-y-6">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 border-b border-zinc-200 pb-3">
              {Object.keys(ITEMS).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === cat
                      ? "bg-primary text-white"
                      : "bg-zinc-100 text-zinc-650 hover:bg-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Active Category Item Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ITEMS[activeTab].map((item) => {
                const count = cart[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    className={`border rounded-xl p-5 flex items-center justify-between transition-all select-none ${
                      count > 0
                        ? "border-primary bg-red-50/20"
                        : "border-zinc-250 hover:border-zinc-400 bg-white"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{item.emoji}</span>
                      <div>
                        <h4 className="font-bold text-sm text-zinc-800 uppercase tracking-wide">
                          {item.name}
                        </h4>
                        <p className="text-[10px] text-zinc-500 font-semibold mt-0.5 uppercase tracking-wider">
                          {item.volume} yd³ · {item.weight} lbs
                        </p>
                      </div>
                    </div>

                    {/* Counter selector logic */}
                    {count === 0 ? (
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="bg-zinc-100 hover:bg-primary hover:text-white p-2 rounded-full text-zinc-700 transition-colors"
                        aria-label={`Add ${item.name}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="flex items-center space-x-3 bg-zinc-100 rounded-full px-2 py-1 border border-zinc-200">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="hover:text-primary p-1 text-zinc-600 transition-colors"
                          aria-label={`Decrease ${item.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-black text-zinc-850 w-4 text-center">{count}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="hover:text-primary p-1 text-zinc-600 transition-colors"
                          aria-label={`Increase ${item.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center text-[10px] text-zinc-500 leading-relaxed max-w-md mx-auto pt-6 border-t border-zinc-150">
            * This is an estimation utility based on average densities. For precise container scheduling 
            or specific commercial project planning, talk to our dispatcher at (706) 555-0199.
          </div>
        </div>
      </section>
    </div>
  );
}
