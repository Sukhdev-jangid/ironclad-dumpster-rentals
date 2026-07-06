"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Phone, Mail, Clock, MapPin, CheckCircle, Send, ShieldAlert } from "lucide-react";
import confetti from "canvas-confetti";

function ContactContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") || "quote";
  const initialSize = searchParams.get("size") || "";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceNeeded: initialType === "book" ? "book" : initialType === "hauler" ? "hauler" : "quote",
    dumpsterSize: initialSize || "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync initial parameters if they change
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      serviceNeeded: initialType === "book" ? "book" : initialType === "hauler" ? "hauler" : "quote",
      dumpsterSize: initialSize || prev.dumpsterSize,
    }));
  }, [initialType, initialSize]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate network latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Fire confetti celebration
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#D32F2F", "#111111", "#2E7D32", "#FFD700"],
      });
    }, 1200);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      {/* Hero Header */}
      <section className="bg-charcoal text-white py-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(211,47,47,0.1),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left space-y-4">
          <div className="text-xs font-black text-primary uppercase tracking-widest">
            CONTACT DISPATCH
          </div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            Get in Touch
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Have questions about sizes, weight limits, or local drop-offs? 
            Fill out the form or give our Rome dispatch crew a call directly.
          </p>
        </div>
      </section>

      {/* Main split layout */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: Info cards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-8 space-y-6">
              <h2 className="text-xl font-black uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-4">
                Office Information
              </h2>

              <div className="space-y-4">
                <a
                  href="tel:7065550199"
                  className="flex items-start space-x-4 group p-2 hover:bg-zinc-100/50 rounded transition-colors"
                >
                  <div className="bg-red-50 text-primary p-2.5 rounded-lg mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest leading-none">
                      Phone Number
                    </h3>
                    <p className="text-base font-black text-zinc-850 group-hover:text-primary transition-colors mt-1.5">
                      (706) 555-0199
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">Call or Text. We answer every time.</p>
                  </div>
                </a>

                <a
                  href="mailto:sales@ironcladdumpsterrental.com"
                  className="flex items-start space-x-4 group p-2 hover:bg-zinc-100/50 rounded transition-colors"
                >
                  <div className="bg-red-50 text-primary p-2.5 rounded-lg mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest leading-none">
                      Email Address
                    </h3>
                    <p className="text-base font-black text-zinc-850 group-hover:text-primary transition-colors mt-1.5">
                      sales@ironcladdumpsterrental.com
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">Response within 1 business hour.</p>
                  </div>
                </a>

                <div className="flex items-start space-x-4 p-2">
                  <div className="bg-red-50 text-primary p-2.5 rounded-lg mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest leading-none">
                      Operating Hours
                    </h3>
                    <p className="text-sm font-bold text-zinc-800 mt-1.5">
                      Mon – Sat: 7:00 AM – 6:00 PM
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">Sunday drop-offs scheduled by arrangement.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-2">
                  <div className="bg-red-50 text-primary p-2.5 rounded-lg mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest leading-none">
                      Main Depot
                    </h3>
                    <p className="text-sm font-bold text-zinc-800 mt-1.5">
                      51 E 20th St SW, Rome, GA 30161
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">Our trucks deploy directly from Floyd County.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 text-white rounded-xl p-6 space-y-3 flex items-start space-x-3">
              <ShieldAlert className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wide">Emergency Deliveries</h4>
                <p className="text-zinc-400 text-xs leading-relaxed mt-1">
                  Need an after-hours dumpster exchange or same-day storm cleanup drop-off? 
                  Call our emergency dispatch line directly. Same-day service based on remaining container inventory.
                </p>
              </div>
            </div>
          </div>

          {/* Right panel: Contact form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-zinc-200 rounded-xl p-8 shadow-sm">
              {isSubmitted ? (
                <div className="text-center py-12 space-y-6 max-w-md mx-auto">
                  <div className="bg-emerald-50 text-emerald-600 p-4 rounded-full w-fit mx-auto animate-bounce">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-black uppercase tracking-tight text-zinc-900">
                      Message Received!
                    </h2>
                    <p className="text-zinc-600 text-sm leading-relaxed">
                      Thank you, <span className="font-bold text-zinc-950">{formData.name}</span>. 
                      Our dispatch crew has received your request and will follow up at{" "}
                      <span className="font-bold text-zinc-950">{formData.phone}</span> within 15 minutes!
                    </p>
                  </div>
                  <div className="bg-zinc-50 rounded-lg p-4 text-xs text-zinc-500 font-medium">
                    Submission details: Request for{" "}
                    <span className="font-bold text-primary uppercase">
                      {formData.serviceNeeded === "book"
                        ? `Booking (${formData.dumpsterSize || "No Size Selected"} Yard)`
                        : formData.serviceNeeded === "hauler"
                        ? "Hauler Application"
                        : "Quote Estimate"}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        serviceNeeded: "quote",
                        dumpsterSize: "",
                        message: "",
                      });
                    }}
                    className="text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-xl font-black uppercase tracking-wider text-zinc-800 border-b border-zinc-150 pb-4">
                    Send a Message
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-black uppercase tracking-wider text-zinc-500">
                        Your Name <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-zinc-50 border border-zinc-200 focus:border-primary rounded px-4 py-3 text-zinc-900 text-sm outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-black uppercase tracking-wider text-zinc-500">
                        Phone Number <span className="text-primary">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(706) 555-0100"
                        className="w-full bg-zinc-50 border border-zinc-200 focus:border-primary rounded px-4 py-3 text-zinc-900 text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-black uppercase tracking-wider text-zinc-500">
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-primary rounded px-4 py-3 text-zinc-900 text-sm outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-black uppercase tracking-wider text-zinc-500">
                        Service Needed
                      </label>
                      <select
                        name="serviceNeeded"
                        value={formData.serviceNeeded}
                        onChange={handleChange}
                        className="w-full bg-zinc-50 border border-zinc-200 focus:border-primary rounded px-4 py-3 text-zinc-900 text-sm outline-none transition-colors"
                      >
                        <option value="quote">Get a Quote Estimate</option>
                        <option value="book">Book a Dumpster Online</option>
                        <option value="hauler">Apply to Hauler Program</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-black uppercase tracking-wider text-zinc-500">
                        Recommended/Preferred Size
                      </label>
                      <select
                        name="dumpsterSize"
                        value={formData.dumpsterSize}
                        onChange={handleChange}
                        className="w-full bg-zinc-50 border border-zinc-200 focus:border-primary rounded px-4 py-3 text-zinc-900 text-sm outline-none transition-colors"
                      >
                        <option value="">Not Sure / Need Advice</option>
                        <option value="15">15 Yard Dumpster</option>
                        <option value="20">20 Yard Dumpster</option>
                        <option value="30">30 Yard Dumpster</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-black uppercase tracking-wider text-zinc-500">
                      Describe your project / waste type
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us what you're throwing out (e.g. shingles, household furniture, dirt) so we can ensure weight allowances are correct."
                      className="w-full bg-zinc-50 border border-zinc-200 focus:border-primary rounded px-4 py-3 text-zinc-900 text-sm outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded text-xs font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-primary/10 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col min-h-screen items-center justify-center bg-white">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}

