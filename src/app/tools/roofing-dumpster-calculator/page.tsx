"use client";

import { useState } from "react";
import Link from "next/link";
import { Layers, HelpCircle, Phone, ArrowRight, ShieldAlert, CheckCircle } from "lucide-react";

const SHINGLE_TYPES = [
  { id: "threetab", name: "Three-Tab Shingles", weightPerSq: 240, desc: "Standard entry-level asphalt shingles. Lightweight.", emoji: "🏠" },
  { id: "architectural", name: "Architectural", weightPerSq: 415, desc: "Dimensional thicker fiberglass shingles. Medium weight.", emoji: "🏡" },
  { id: "slate", name: "Slate / Tile Shingles", weightPerSq: 800, desc: "Heavy slate or natural clay tiles. High density.", emoji: "🧱" },
];

const PITCHES = [
  { label: "Flat / Low (3/12)", multiplier: 1.03 },
  { label: "Medium (6/12)", multiplier: 1.12 },
  { label: "Steep (9/12)", multiplier: 1.25 },
  { label: "Very Steep (12/12)", multiplier: 1.415 },
];

export default function RoofingCalculator() {
  const [selectedShingle, setSelectedShingle] = useState("architectural");
  const [inputType, setInputType] = useState<"squares" | "sqft">("squares");
  
  // Inputs
  const [roofSquares, setRoofSquares] = useState<number>(20);
  const [groundSqft, setGroundSqft] = useState<number>(2000);
  const [pitchMultiplier, setPitchMultiplier] = useState<number>(1.12);
  const [layers, setLayers] = useState<number>(1);

  const shingle = SHINGLE_TYPES.find((s) => s.id === selectedShingle) || SHINGLE_TYPES[1];

  // Convert inputs to Roof Squares
  let calculatedSquares = roofSquares;
  if (inputType === "sqft") {
    const roofSqft = groundSqft * pitchMultiplier;
    calculatedSquares = Math.round((roofSqft / 100) * 10) / 10;
  }

  // Calculate total weight
  const totalWeightLbs = calculatedSquares * shingle.weightPerSq * layers;
  const totalTons = totalWeightLbs / 2000;

  // Recommended dumpster logic
  let recommendedSize = "15 Yd";
  let maxWeight = 4000; // 2 Tons (15 Yard weight limit)
  
  if (totalWeightLbs > 4000) {
    recommendedSize = "30 Yd";
    maxWeight = 8000; // 4 Tons (30 Yard weight limit)
  }

  const weightPercentage = maxWeight ? Math.min(100, Math.round((totalWeightLbs / maxWeight) * 100)) : 0;
  const isOverLimit = totalWeightLbs > 8000;

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      {/* Page Hero */}
      <section className="bg-charcoal text-white py-12 relative border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(211,47,47,0.1),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left space-y-3">
          <div className="text-xs font-black text-primary uppercase tracking-widest flex items-center justify-center lg:justify-start space-x-2">
            <Layers className="w-3.5 h-3.5" />
            <span>ROOFING ESTIMATOR</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
            Roofing Shingle Weight Calculator
          </h1>
          <p className="text-zinc-300 text-sm max-w-xl leading-relaxed">
            Estimate your shingle tear-off weight and find the right roll-off container size. 
            Select options below to calculate estimated tonnage.
          </p>
        </div>
      </section>

      {/* Main split layout */}
      <section className="flex-1 py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Form inputs */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Step 1: Shingle Type selection */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-sm text-zinc-500 uppercase tracking-widest">
              1. Select Shingle Type
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SHINGLE_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedShingle(type.id)}
                  className={`border rounded-xl p-5 text-left flex flex-col justify-between h-40 transition-all select-none ${
                    selectedShingle === type.id
                      ? "border-primary bg-red-50/20"
                      : "border-zinc-250 hover:border-zinc-400 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-3xl">{type.emoji}</span>
                    {selectedShingle === type.id && (
                      <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-sm text-zinc-800 uppercase tracking-wide">{type.name}</h4>
                    <p className="text-[10px] text-zinc-500 font-semibold">{type.weightPerSq} lbs/Square</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Area Size */}
          <div className="space-y-4 border-t border-zinc-200 pt-6">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-zinc-500 uppercase tracking-widest">
                2. Enter Roof Area
              </h3>
              <div className="flex bg-zinc-150 p-1 rounded-full text-xs font-semibold">
                <button
                  onClick={() => setInputType("squares")}
                  className={`px-3 py-1.5 rounded-full transition-colors ${
                    inputType === "squares" ? "bg-white text-zinc-800 shadow-sm" : "text-zinc-500"
                  }`}
                >
                  Squares (100 sq ft)
                </button>
                <button
                  onClick={() => setInputType("sqft")}
                  className={`px-3 py-1.5 rounded-full transition-colors ${
                    inputType === "sqft" ? "bg-white text-zinc-800 shadow-sm" : "text-zinc-500"
                  }`}
                >
                  Footprint Sq Ft
                </button>
              </div>
            </div>

            {inputType === "squares" ? (
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-500">
                  <span>ROOF SQUARES COUNT:</span>
                  <span className="text-zinc-800 text-sm font-black">{roofSquares} Squares</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={roofSquares}
                  onChange={(e) => setRoofSquares(Number(e.target.value))}
                  className="w-full accent-primary bg-zinc-200 h-1.5 rounded-lg appearance-none cursor-pointer"
                />
                <div className="text-[10px] text-zinc-400 font-bold">
                  Covers {roofSquares * 100} Square Feet of roofing area.
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-500 uppercase">
                    Ground Footprint (Sq Ft)
                  </label>
                  <input
                    type="number"
                    value={groundSqft}
                    onChange={(e) => setGroundSqft(Math.max(0, Number(e.target.value)))}
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-primary rounded px-4 py-3 text-zinc-900 text-sm outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-500 uppercase">
                    Roof Pitch (Incline)
                  </label>
                  <select
                    value={pitchMultiplier}
                    onChange={(e) => setPitchMultiplier(Number(e.target.value))}
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-primary rounded px-4 py-3 text-zinc-900 text-sm outline-none transition-colors"
                  >
                    {PITCHES.map((p) => (
                      <option key={p.label} value={p.multiplier}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Layers */}
          <div className="space-y-4 border-t border-zinc-200 pt-6">
            <h3 className="font-extrabold text-sm text-zinc-500 uppercase tracking-widest">
              3. Select Shingle Layers
            </h3>
            <div className="flex gap-4">
              {[1, 2, 3].map((layer) => (
                <button
                  key={layer}
                  onClick={() => setLayers(layer)}
                  className={`flex-1 py-4 border rounded-xl text-center font-bold text-xs uppercase tracking-wider transition-all select-none ${
                    layers === layer
                      ? "border-primary bg-red-50/20 text-primary"
                      : "border-zinc-250 hover:border-zinc-400 bg-white text-zinc-650"
                  }`}
                >
                  {layer} {layer === 1 ? "Layer" : "Layers"}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-zinc-400 leading-relaxed font-semibold">
              * Older roofs frequently have two or three layers overlaying each other, multiplying the total weight.
            </p>
          </div>

        </div>

        {/* Right Column: Output dashboard */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div className="bg-zinc-950 text-white border border-zinc-850 p-6 rounded-2xl shadow-xl space-y-6">
            <div className="border-b border-zinc-850 pb-4">
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest block">
                RECOMMENDED DUMPSTER
              </span>
              <span className="text-xl font-black text-primary uppercase tracking-wider">
                {isOverLimit ? "Multiple Dumpsters Required" : `${recommendedSize} Container`}
              </span>
            </div>

            {/* Calculations Dashboard list */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-zinc-900 pb-2">
                <span className="text-zinc-400">Total Squares:</span>
                <span className="font-bold text-white">{calculatedSquares} Sq</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 pb-2">
                <span className="text-zinc-400">Total Layer Count:</span>
                <span className="font-bold text-white">{layers} x</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900 pb-2">
                <span className="text-zinc-400">Est. Weight (lbs):</span>
                <span className="font-bold text-white">{totalWeightLbs.toLocaleString()} lbs</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-zinc-400">Est. Weight (tons):</span>
                <span className="font-black text-primary">{totalTons.toFixed(2)} Tons</span>
              </div>
            </div>

            {/* Capacity Meter */}
            <div className="space-y-2 border-t border-zinc-850 pt-4">
              <div className="flex justify-between text-xs font-bold text-zinc-400">
                <span>DUMPSTER LIMIT LOAD</span>
                <span>{weightPercentage}%</span>
              </div>
              <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  style={{ width: `${weightPercentage}%` }}
                  className={`h-full transition-all duration-500 ${
                    isOverLimit ? "bg-primary animate-pulse" : "bg-success-green"
                  }`}
                />
              </div>
              <div className="text-[10px] text-zinc-400 flex justify-between">
                <span>0 Tons</span>
                <span>{recommendedSize === "15 Yd" ? "2 Tons Limit" : "4 Tons Limit"}</span>
              </div>
            </div>

            {/* Warnings */}
            {isOverLimit && (
              <div className="bg-primary/10 border border-primary/20 text-primary p-4 rounded text-xs leading-relaxed flex items-start space-x-3">
                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block uppercase tracking-wider text-white">Weight Limit Warning</span>
                  Your shingle waste exceeds the 4-ton weight limit of a single 30-yard dumpster. You will need multiple containers or expect weight overage charges.
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="space-y-3 pt-4">
              <Link
                href={`/contact?type=book&size=${recommendedSize.split(" ")[0]}`}
                className="block w-full bg-primary hover:bg-primary-hover text-white text-center py-3.5 rounded text-xs font-black uppercase tracking-widest transition-colors shadow"
              >
                Schedule Container
              </Link>
              <a
                href="tel:7065550199"
                className="block w-full border border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-white text-center py-3.5 rounded text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Call (706) 555-0199
              </a>
            </div>
          </div>

          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-5 space-y-2 text-xs text-zinc-500">
            <h4 className="font-bold text-zinc-700 uppercase tracking-wide">Standard Overage Rate</h4>
            <p className="leading-relaxed">
              We charge a flat $75 per additional ton if your dumpster load exceeds its included weight limit allowance. 
              Always size up when estimating multi-layered roofs to save booking multiple drop-offs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
