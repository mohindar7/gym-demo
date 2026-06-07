"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck, ChevronDown, ArrowRight, Calendar } from "lucide-react";

export default function Memberships() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const trainers = [
    {
      name: "Marcus Chen",
      specialty: "Strength",
      certification: "NASM-CPT",
      bio: "Specializing in Olympic weightlifting and functional hypertrophy for elite athletes.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGcx3OtOktlf2P5AHfM_59j0W2r9Lh4bM0UTEtz7vS8msnSghom6eG-jN_qEXqSehk9VqO7zyLHkq8QGRYFb1uvT5w5pX8DtsJIq3MZ6yer1BWo6Hceb3J2pypYh2hFENv1ir_cO6cY8D9SVJoPBzBJYzbwvA_mvd9qZ0r2sT0lFQ8lm9mGJFybJVmSqQ_a-ylwkwl-EkSyXR3rIkNU3XI5KJt9Zthaq32VTUlZYLDwdQqk9Rr2zbAXMYdWNsMTAWmvNu9Rt49yqKC"
    },
    {
      name: "Sarah Jenkins",
      specialty: "HIIT",
      certification: "CrossFit L2",
      bio: "Expert in metabolic conditioning and high-intensity interval performance optimization.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAh8X9C3FxN5ZzcuBk9sOona9Krv-eeTRqpDhAVQtqGgs5nqZb78o2cE3NwvC0WJgCGJX3dIGH1tsLAGP_s7wkn_NeFT_dRxw_6ZznVcOZuKYvG7NyksZI2Nrb31Q7jUxZzqUvfXXECcPLBpqZyFP3RcmWS8Yi2nGoUsUvaUVFOms1zmluB7k9o5zfaJosB7RA6j9oh6bjP1J5zABVGouREDsRjyH_R6ViM3dsw0nqYqtykQ1Q9rMjUGm0YLb4uf98Q4LPLwN0saDFy"
    },
    {
      name: "Elena Rodriguez",
      specialty: "Yoga",
      certification: "RYT-500",
      bio: "Specializing in mobility, breathwork, and structural restoration for performance athletes.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwM-Ewms0aC22ooQItyPXqKHBq8BlFEjfZXlMbF8Lq--u3MB3MkvCk7bdH6mof1slYJt33xEq8lZly5n2LakbKsWYY6u5GanXsNhaXBsxBJd_gZsbuCwRaCwsR8a8xDN3DSjap_YLhJRVyeNx51ywf_hQe-TSs8Um4uVhsNf8cXJ-TNe40i9xu8nB-FJn9NYHuJo19ffyaKrFmYuLsgwvkUXcNa3vtCb2VI2PEBLokoNtK3bsljqv8q_6w8nOqUyJ_hbZ4wcsuF_I_"
    }
  ];

  const faqs = [
    {
      question: "Can I freeze my membership?",
      answer: "Yes, members can freeze their membership for up to 3 months per calendar year for medical or travel reasons. A monthly maintenance fee of $15 applies during the freeze period."
    },
    {
      question: "Are guest passes included?",
      answer: "Annual VIP members receive 2 complimentary guest passes per month. Standard Monthly and Quarterly members can purchase day passes for guests at a preferred rate of $35."
    },
    {
      question: "How do I book a private session?",
      answer: "Private sessions can be booked directly through the Onyx Athletics app or by speaking with our concierge at the front desk. We recommend booking 48 hours in advance for preferred trainers."
    },
    {
      question: "What is the \"Onyx Elite Kit\"?",
      answer: "The Kit is an exclusive bundle for our Annual members, featuring a premium co-branded duffel bag, a tech-fabric workout set, and a wearable biometric sensor for advanced tracking."
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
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
          <p className="text-primary font-label-bold tracking-[0.2em] uppercase text-xs sm:text-sm">Select Your Tier</p>
          <h1 className="font-display text-4xl sm:text-6xl font-black uppercase leading-none text-white">Elite Memberships</h1>
          <p className="max-w-2xl text-on-surface-variant text-base sm:text-lg leading-relaxed">
            Unlock access to world-class facilities, personalized data tracking, and a community of high-performers driven by results.
          </p>
        </div>
        
        {/* Pricing Bento/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          
          {/* Monthly */}
          <div className="glass-card p-8 flex flex-col gap-6 group hover:border-white/20 transition-all duration-300 bounce-hover text-left">
            <div className="space-y-2">
              <h3 className="font-display text-xl font-bold uppercase text-white">Monthly</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-4xl font-black text-white">$249</span>
                <span className="text-on-surface-variant font-label-bold text-xs">/MO</span>
              </div>
            </div>
            <ul className="space-y-4 flex-grow text-sm text-on-surface-variant">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body">Full Facility Access</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body">Basic Performance Tracking</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body">Locker &amp; Towel Service</span>
              </li>
            </ul>
            <Link
              href="/facility"
              className="w-full py-4 text-center border border-white/20 rounded-lg font-label-bold hover:bg-white/10 transition-colors uppercase text-xs block text-white"
            >
              Get Started
            </Link>
          </div>

          {/* Annual VIP (Most Popular) */}
          <div className="glass-card-accent p-10 flex flex-col gap-6 relative md:scale-105 z-10 bounce-hover shadow-[0_0_32px_rgba(207,255,0,0.15)] text-left">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full font-label-bold text-[9px] tracking-widest text-black uppercase font-bold">Most Popular</div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-bold uppercase text-gradient-cyan">Annual VIP</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-5xl font-black text-white">$199</span>
                <span className="text-on-surface-variant font-label-bold text-xs">/MO</span>
              </div>
              <p className="text-[10px] text-primary font-bold uppercase tracking-wider">Billed annually ($2,388)</p>
            </div>
            <ul className="space-y-4 flex-grow text-sm text-white">
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body font-semibold text-on-surface">Private Recovery Suite</span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body font-semibold text-on-surface">Biometric Data Analysis</span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body font-semibold text-on-surface">Monthly Guest Pass (2)</span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body font-semibold text-on-surface">Vantage Elite Kit (Gear)</span>
              </li>
            </ul>
            <Link
              href="/facility"
              className="w-full py-4 text-center bg-primary rounded-lg font-label-bold text-black font-bold neon-glow-blue hover:brightness-110 transition-all uppercase text-xs block"
            >
              Join Onyx Elite
            </Link>
          </div>

          {/* Quarterly */}
          <div className="glass-card p-8 flex flex-col gap-6 group hover:border-white/20 transition-all duration-300 bounce-hover text-left">
            <div className="space-y-2">
              <h3 className="font-display text-xl font-bold uppercase text-white">Quarterly</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-4xl font-black text-white">$219</span>
                <span className="text-on-surface-variant font-label-bold text-xs">/MO</span>
              </div>
            </div>
            <ul className="space-y-4 flex-grow text-sm text-on-surface-variant">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body">Full Facility Access</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body">Standard Bio-Tracking</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-body">Priority Booking</span>
              </li>
            </ul>
            <Link
              href="/facility"
              className="w-full py-4 text-center border border-white/20 rounded-lg font-label-bold hover:bg-white/10 transition-colors uppercase text-xs block text-white"
            >
              Get Started
            </Link>
          </div>

        </div>
      </section>

      {/* Trainers Section */}
      <section className="max-w-[1200px] mx-auto px-container-margin mb-section-gap reveal-element">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-16 text-left">
          <div className="border-l-4 border-primary pl-6 space-y-2 text-left">
            <p className="text-primary font-label-bold tracking-widest uppercase text-xs sm:text-sm">The Architects of Performance</p>
            <h2 className="font-display text-3xl font-extrabold uppercase text-white">Expert Trainers</h2>
          </div>
          <Link
            href="/facility"
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors group text-sm font-bold tracking-wider uppercase"
          >
            VIEW ALL COACHES
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((t, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-[24px] aspect-[4/5] glass-card bounce-hover border border-white/5 text-left"
            >
              <Image
                src={t.image}
                alt={`Professional trainer ${t.name}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <span className="bg-primary/20 text-primary border border-primary/20 text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-widest">{t.specialty}</span>
                    <span className="bg-white/10 text-white border border-white/10 text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-widest">{t.certification}</span>
                  </div>
                  <h4 className="font-display text-xl font-bold uppercase text-white">{t.name}</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed">
                    {t.bio}
                  </p>
                  <Link
                    href="/facility"
                    className="mt-4 flex items-center gap-2 text-primary font-label-bold text-xs uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:text-white"
                  >
                    Book Session <Calendar className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[800px] mx-auto px-container-margin mb-section-gap reveal-element">
        <div className="border-l-4 border-primary pl-6 space-y-2 text-left mb-16">
          <span className="text-primary font-label-bold tracking-widest uppercase text-xs">Questions &amp; Answers</span>
          <h2 className="font-display text-3xl font-extrabold uppercase text-white">Membership FAQs</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`faq-card glass-card overflow-hidden ${openFaq === idx ? "open" : ""}`}
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors focus:outline-none"
              >
                <span className="font-display text-base sm:text-lg font-bold uppercase tracking-tight text-white">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openFaq === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className="faq-content px-6 transition-all duration-300 ease-in-out text-left"
                style={{
                  maxHeight: openFaq === idx ? "200px" : "0",
                  paddingBottom: openFaq === idx ? "24px" : "0"
                }}
              >
                <p className="text-on-surface-variant font-body text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      
    </div>
  );
}
