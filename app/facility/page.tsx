"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, Clock, Share2, ShieldCheck } from "lucide-react";

export default function Facility() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    level: "Onyx Prime",
    goals: ""
  });

  const handleFocus = (field: string) => setFocusedInput(field);
  const handleBlur = () => setFocusedInput(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate form values
    if (formData.name.trim() && formData.email.trim() && formData.goals.trim()) {
      setIsModalOpen(true);
      setFormData({
        name: "",
        email: "",
        level: "Vantage Prime",
        goals: ""
      });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal-element").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full pt-32 pb-section-gap">
      
      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-container-margin mb-16 reveal-element active">
        <div className="border-l-4 border-primary pl-6 space-y-4 text-left">
          <span className="text-primary font-label-bold tracking-[0.2em] uppercase text-xs sm:text-sm">
            Unrivaled Excellence
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-black uppercase leading-none text-white">
            WHERE ELITE BECOMES STANDARD
          </h1>
          <p className="max-w-2xl text-on-surface-variant text-base sm:text-lg leading-relaxed">
            Experience the pinnacle of performance technology and recovery science. Our facility is designed for those who demand the absolute best.
          </p>
        </div>
      </section>

      {/* Facility Showcase: Masonry Bento Grid */}
      <section className="max-w-[1200px] mx-auto px-container-margin grid grid-cols-1 md:grid-cols-12 gap-gutter bento-showcase reveal-element">
        
        {/* Large Focus: The Arena */}
        <div className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-[24px] glass-card aspect-video md:aspect-auto h-[360px] md:h-[600px] bounce-hover text-left premium-img-container" onMouseMove={handleMouseMove}>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMzNi_tt_NCi02je3GMHpFqfHcBu7BQ6OVttkQC5wrslrjXzowUki2r1n1mr0k-uRW61yn2-oSfVOwZr7aAdK9opvqT1UUXpEuYnIxjIOfrUUFFCt5KP4RMnddcHBD7Wh1rZURW_4U4kWf5ySLRJZ4DFwXrWtZNLBu_452T21HdOgo1ArOElqRu3-nvczUDvsAO2sgJ5BxSOvidYCuscwGU_64-GlSlASzeqRaKeUK-9QAbKP8XFZ96_wFygFz1uxRtNUZmu-s-13B"
            alt="High-end private gym equipment arena"
            fill
            className="object-cover premium-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent p-8 flex flex-col justify-end">
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white">The Performance Arena</h3>
            <p className="text-on-surface-variant text-sm mt-2 max-w-md">
              Equipped with custom Panatta and Eleiko machinery for precision-engineered strength training.
            </p>
          </div>
        </div>

        {/* Recovery: Cold Plunge */}
        <div className="md:col-span-4 group relative overflow-hidden rounded-[24px] glass-card h-[288px] bounce-hover border border-white/5 text-left premium-img-container" onMouseMove={handleMouseMove}>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa9K_DK4fy7QXQeFmnpupGfCi7hPK1n4NlhC07fy363MRvWGES8T0MDaASN7aPrnwWomfDOEcsezHLq0diKvRfqkXfgad5qgj4sJWNMy3s_hCkpb-kKvP15BUMljgC8QpnpNgdMPbfN3mrt8xFoXRh-_eEVstjK3DG-MHmzDThMK5m6UNPgNQYNxVurOwaZbQjpmbAdXEyb2uNYj45koZgm9bkufEYIfUBs6jeECWBogoHboJzt2sQawl1PxLFh9paBP_M1m762paa"
            alt="Cold plunge recovery pool"
            fill
            className="object-cover premium-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-6 flex flex-col justify-end">
            <span className="text-neon-cyan font-label-bold text-[10px] tracking-widest uppercase mb-1 font-bold">RECOVERY ZONE</span>
            <h3 className="font-display text-lg font-bold uppercase text-white">Cryo-Therapy Suite</h3>
          </div>
        </div>

        {/* Tech: Bio-Feedback */}
        <div className="md:col-span-4 group relative overflow-hidden rounded-[24px] glass-card h-[288px] bounce-hover border border-white/5 text-left premium-img-container" onMouseMove={handleMouseMove}>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuPvqi2JXSXQkVp2pwnpsFFmF9rwFfpz2fG6DaEi9OytKPqAmFvQDOrXK0RXgDWlR0KKMqgRKotkpkGmNUcMhsR1Z4DV3QnGtkR7Q3k3URD9hfB3S1cXSpsdlT2mmHWKOAvFpAdD6oevLdSOZx57hNIYqBxqvC0p2G1GiCg4jFUWKAuzCAObA6VOwRtENi7_2e_H6PCwU1PcKTwGKLk0iKwbOAHbzGY2ccSXTE72ohkj9fYNHivKbs4z_HKmeboUrUj-b1_or4li06"
            alt="Performance testing biometric monitors mockup"
            fill
            className="object-cover premium-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-6 flex flex-col justify-end">
            <span className="text-neon-cyan font-label-bold text-[10px] tracking-widest uppercase mb-1 font-bold">TECH INTEGRATION</span>
            <h3 className="font-display text-lg font-bold uppercase text-white">Bio-Metrics Lab</h3>
          </div>
        </div>

        {/* Recovery: Sauna */}
        <div className="md:col-span-4 group relative overflow-hidden rounded-[24px] glass-card h-[340px] bounce-hover border border-white/5 text-left premium-img-container" onMouseMove={handleMouseMove}>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfWNcZ3aE0c0Zpg_dcWkL9lJ158dFfF3BKQErvAPSs2JCN6ZjQvMrgRT1Dl3ByHZPto9HqUr0lQw3Q09jWeNP3VQ3gLmXP5sUMZV0Wqct3dv_GEhkam4EPUDb-M3y_uNXuj7sxj0xxGyI0mgGD-aMkNWJYGLXXsqp3-nK4LCcD5S4ZxBVuecoFZcPfweLAeIBIc2X5ERC2nUoh9HsHdjegOqn0bJwnZj12wxske-O02PgnIcruLOjYXJnTepgbl4HpPgjtExfIdRTk"
            alt="Luxury infrared sauna"
            fill
            className="object-cover premium-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-6 flex flex-col justify-end">
            <h3 className="font-display text-lg font-bold uppercase text-white">Infrared Sanctuary</h3>
          </div>
        </div>

        {/* Equipment: Detailed */}
        <div className="md:col-span-8 group relative overflow-hidden rounded-[24px] glass-card h-[340px] bounce-hover border border-white/5 text-left premium-img-container" onMouseMove={handleMouseMove}>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx3UhQ4DH7QaIkqDSK8uyfa5b4fUdlST0R_zJ8IdGmudBqSPkWg2idU5Q1gP4h3AZk5VmDPGUuh3v0BTf_U8e3kpkAsf6AzQW5MSMvmdEv67Pjtj02wLbn9X8ul1oqWzeyJkK4-6idmrD6Els79coewjnt8uGxwuZwAHFRMdpxPXqyuTBn6_gTR33BRjrdKAv1QvuWM9FfekZbwAwfnWTxzmeL3LbkAshliHUf6rTw7tvhWZAQ4LRjPYA_EXkYh4zAz0I8iBnjykyU"
            alt="Chrome plated dumbbells close-up details"
            fill
            className="object-cover premium-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 to-transparent p-8 flex flex-col justify-end">
            <h3 className="font-display text-xl font-bold uppercase text-white">Precision Gear</h3>
            <p className="text-on-surface-variant text-sm mt-2 max-w-sm">
              Every tool in our arsenal is selected for ergonomic superiority and metabolic efficiency.
            </p>
          </div>
        </div>

      </section>

      {/* Contact & Inquiry Form Section */}
      <section className="max-w-[1200px] mx-auto px-container-margin mt-section-gap grid grid-cols-1 lg:grid-cols-2 gap-stack-md reveal-element">
        
        {/* Contact Details Card */}
        <div className="glass-card p-10 flex flex-col justify-between h-full bg-white/5 text-left" onMouseMove={handleMouseMove}>
          <div>
            <h2 className="font-display text-3xl font-extrabold uppercase mb-10 text-white">
            CONTACT THE <br />
            <span className="text-electric-blue">CONCIERGE</span>
          </h2>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 flex items-center justify-center bg-electric-blue/15 rounded-full border border-electric-blue/30 text-electric-blue flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-on-surface font-label-bold uppercase tracking-widest text-[10px] mb-1 font-bold">Our Location</p>
                  <p className="font-body text-sm sm:text-base leading-relaxed">888 Performance Blvd, District X<br />Silicon Valley, CA 94043</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 flex items-center justify-center bg-electric-blue/15 rounded-full border border-electric-blue/30 text-electric-blue flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-on-surface font-label-bold uppercase tracking-widest text-[10px] mb-1 font-bold">Access Hours</p>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                    <span className="text-on-surface-variant">Mon — Fri:</span>
                    <span className="font-label-bold text-white">04:00 - 23:00</span>
                    <span className="text-on-surface-variant">Sat — Sun:</span>
                    <span className="font-label-bold text-white">06:00 - 21:00</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 flex items-center justify-center bg-electric-blue/15 rounded-full border border-electric-blue/30 text-electric-blue flex-shrink-0">
                  <Share2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-on-surface font-label-bold uppercase tracking-widest text-[10px] mb-1 font-bold">Stay Connected</p>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs font-bold tracking-wider text-white">
                    <a className="text-on-surface hover:text-electric-blue transition-colors" href="#">INSTAGRAM</a>
                    <a className="text-on-surface hover:text-electric-blue transition-colors" href="#">TWITTER / X</a>
                    <a className="text-on-surface hover:text-electric-blue transition-colors" href="#">LINKEDIN</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-on-surface-variant italic font-body text-sm leading-relaxed">
            "Exclusivity is our core. Membership is by invitation or assessment only."
          </p>
          </div>
        </div>

        {/* Inquiry Form Card */}
        <div className="glass-card p-10 relative overflow-hidden bg-white/5 text-left" onMouseMove={handleMouseMove}>
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-electric-blue/10 blur-[120px] pointer-events-none rounded-full"></div>
          <h3 className="font-display text-2xl font-bold uppercase mb-8 text-white">Inquiry for Access</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2 form-group">
                <label
                  className={`font-label-bold text-[10px] uppercase tracking-widest block font-bold transition-all ${
                    focusedInput === "name" ? "text-accent-cyan [text-shadow:0_0_8px_rgba(0,242,255,0.3)]" : "text-on-surface-variant"
                  }`}
                >
                  Full Name
                </label>
                <input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onFocus={() => handleFocus("name")}
                  onBlur={handleBlur}
                  className="w-full bg-surface-container-lowest border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all text-white text-sm"
                  placeholder="Alexander Sterling"
                  type="text"
                  required
                />
              </div>
              <div className="space-y-2 form-group">
                <label
                  className={`font-label-bold text-[10px] uppercase tracking-widest block font-bold transition-all ${
                    focusedInput === "email" ? "text-accent-cyan [text-shadow:0_0_8px_rgba(0,242,255,0.3)]" : "text-on-surface-variant"
                  }`}
                >
                  Digital Address
                </label>
                <input
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => handleFocus("email")}
                  onBlur={handleBlur}
                  className="w-full bg-surface-container-lowest border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all text-white text-sm"
                  placeholder="a.sterling@elite.com"
                  type="email"
                  required
                />
              </div>
            </div>
            <div className="space-y-2 form-group">
              <label className="font-label-bold text-[10px] uppercase tracking-widest text-on-surface-variant block font-bold">
                Membership Level
              </label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full bg-surface-container-lowest border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan transition-all text-white text-sm appearance-none cursor-pointer"
              >
                <option>Onyx Prime</option>
              <option>Elite Performance</option>
              <option>Pro-Athlete Tier</option>
              </select>
            </div>
            <div className="space-y-2 form-group">
              <label
                className={`font-label-bold text-[10px] uppercase tracking-widest block font-bold transition-all ${
                  focusedInput === "goals" ? "text-accent-cyan [text-shadow:0_0_8px_rgba(0,242,255,0.3)]" : "text-on-surface-variant"
                }`}
              >
                Performance Goals
              </label>
              <textarea
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                onFocus={() => handleFocus("goals")}
                onBlur={handleBlur}
                className="w-full bg-surface-container-lowest border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all text-white text-sm"
                placeholder="Tell us about your athletic objectives..."
                rows={4}
                required
              />
            </div>
            <button
              className="w-full bg-electric-blue text-black font-bold py-4 font-display font-black uppercase tracking-widest rounded-lg btn-morph neon-glow-blue transition-all duration-300 text-sm"
              type="submit"
            >
              REQUEST BRIEFING
            </button>
            <p className="text-center text-[9px] text-on-surface-variant/50 uppercase tracking-[0.2em] mt-4">
              Confidential processing within 24 hours
            </p>
          </form>
        </div>

      </section>

      {/* Google Map Section */}
      <section className="max-w-[1200px] mx-auto px-container-margin mt-section-gap reveal-element">
        <div className="border-l-4 border-primary pl-6 space-y-2 text-left mb-10">
          <span className="text-primary font-label-bold tracking-widest uppercase text-xs">Find Us</span>
          <h2 className="font-display text-3xl font-extrabold uppercase text-white">Our Location</h2>
          <p className="text-on-surface-variant text-sm">888 Performance Blvd, District X — Silicon Valley, CA 94043</p>
        </div>

        <div className="relative rounded-[24px] overflow-hidden border border-white/08 shadow-[0_0_48px_rgba(207,255,0,0.08)]" style={{ height: "480px" }}>
          {/* Pear lime top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary z-10" />

          <iframe
            title="Onyx Athletics Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639490355542!2d-122.08624918469227!3d37.42199997982437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02425dad8f%3A0x6c296c66619367e0!2sGoogleplex!5e0!3m2!1sen!2sus!4v1686000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(175deg) saturate(0.6) brightness(0.85)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Overlay pin card */}
          <div className="absolute bottom-6 left-6 glass-card px-6 py-4 flex items-center gap-4 z-10 border border-primary/30 shadow-[0_0_24px_rgba(207,255,0,0.12)]">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-black" />
            </div>
            <div>
              <p className="font-display font-bold text-white text-sm uppercase tracking-wider">Onyx Athletics</p>
              <p className="text-on-surface-variant text-xs mt-0.5">888 Performance Blvd, Silicon Valley</p>
            </div>
            <a
              href="https://maps.google.com/?q=Googleplex,Mountain+View,CA"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 bg-primary text-black font-label-bold text-[10px] uppercase tracking-widest px-4 py-2 rounded-[16px] hover:brightness-110 transition-all btn-morph whitespace-nowrap"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      <div
        className={`modal-overlay ${isModalOpen ? "open" : ""}`}
        onClick={() => setIsModalOpen(false)}
      >
        <div
          className="modal-container glass-card p-10 text-center relative overflow-hidden bg-black/95 border border-white/10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-cyan/15 blur-[60px] rounded-full"></div>
          <ShieldCheck className="w-16 h-16 text-accent-cyan mb-6 neon-text-cyan mx-auto" />
          <h3 className="font-display text-2xl font-black uppercase mb-4 text-gradient-cyan">
            Briefing Request Submitted
          </h3>
          <p className="font-body text-on-surface-variant text-sm mb-8 leading-relaxed">
            Your credentials and performance objectives are under review. An Onyx Athletics concierge officer will contact you within 24 hours via secure briefing invite.
          </p>
          <button
            onClick={() => setIsModalOpen(false)}
            className="bg-primary text-black font-bold px-8 py-3 rounded-lg btn-morph neon-glow-blue w-full uppercase tracking-wider focus:outline-none"
          >
            Acknowledge
          </button>
        </div>
      </div>
      
    </div>
  );
}
