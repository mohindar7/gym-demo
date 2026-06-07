"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ShieldCheck, ArrowRight, Activity, Dumbbell, Zap, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const testimonials = [
    {
      name: "MARCUS R.",
      role: "CEO, TECH INNOVATIONS",
      quote: "Onyx Athletics didn't just change my body; it re-engineered my mental focus. The precision of the training is unmatched in the industry.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnjItHNEHIuq7WuXOw21z9gt9Scjvz80JsepEcuCDjkBVmBZUVIYC-zt5JMc03Z6GTbo5Zr0llert_Pt6XGPZ1YQ8oBc20q3EoiElQQsIom13F5E5nR-QTzs3Sbv4TVgvoV1iEkZ5N4bk7L7O-0fxdKlagVpjvULNeMZ4I45HvGQGRCGq9T9zwrQAY4uhcdrUWPg-9-1IW08KJmpmYxhyIKljUavsWNwO887RzVP-J9TbwvZKKLq-qFUhhO88GUiLrQUHUjoZemBps"
    },
    {
      name: "SARAH L.",
      role: "PRO ATHLETE",
      quote: "The recovery facilities alone are worth the membership. I've never felt this rejuvenated after such intense programming.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBhz0yofja90hFf7zXzOsTwQcP0i5X23EZLiIjClqjAgEXxJzIHWghuj5NL8HOkYU_q8uwsMErWO5Z-cSdrfv5qia_kMPH_r7OV3xrUJOr15hTmhAPAdY5LE42MVi9d_rLtgsD6iu2_2jaCrM-EbebMdMkmN-ytYIviytXgqIt5a3UB49EFKaogGrnupSb23X3QLqB3ILL9TG03ZXv6Xdg8taCT9cmG2W6aj8l6AWYUIXLEWWZiunwDvnorDfcUiSJwGNULvsONssQ"
    },
    {
      name: "DAVID K.",
      role: "PRIVATE EQUITY PARTNER",
      quote: "A community of like-minded individuals who push you to be better every single day. The best investment I've made in myself.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZjXAUc5ozy24EikvAVkKKZDcgW_127gjWPfL81RCkuUVpEtliKpVMzBosXfhbMadJj2fc1xPJoAAPY4MRP4R-5KagU6wJIW1kJNeJfv6QevfPlCHzXuBc35YHb0GwtQsPcDAh8vNR2vXeT2zvrtTsb3fhZ6MCY9KRW1CMWteyqkVEUP5REoe5cJLgpUMxGnb59qUERN1DiJtnUCZuOZBdMdeTT0auz-DVXcOwQaFgh9uQarNTZOjcyCHQAavEBhR7EufwPmZb5Xnt"
    }
  ];

  const nextTestimonial = () => {
    if (activeSlide < testimonials.length - 1) {
      setActiveSlide(activeSlide + 1);
    }
  };

  const prevTestimonial = () => {
    if (activeSlide > 0) {
      setActiveSlide(activeSlide - 1);
    }
  };

  // Scroll reveal trigger simulation in React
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
    <div className="relative w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLyNkq79ewpROKbmfff_sAst0AepJE2hgwr5d66AClc7hiBXxz6aFtQbRkx-BDzseSg2FH4OM3was3lWp1GoJLqf3uDG-8mpvpMJ8dFNEyBZjLZn3M-BA122zK0n5LKmLnvVXOI68Zggj0SVgxlobcVOnEUBGv31wFupmSOe1hlJr9tYokg8xvXT64ZjGyP9vOOcLJRUzUsL2TJm-YaHCaUV53zBtg49ykCMkDWaOTfW8YOl2umALBHa24b1MxRNAjyVbkqP2CrxWG"
            alt="Cinematic athlete performing high-performance deadlift"
            fill
            className="object-cover hero-mask opacity-55"
            priority
          />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-container-margin text-center reveal-element active">
          <h1 className="font-display text-4xl sm:text-6xl md:text-8xl font-black uppercase mb-6 leading-tight tracking-tight">
            Transform Your <span className="text-gradient-cyan">Body</span>.<br />Elevate Your Life.
          </h1>
          <p className="font-body text-lg sm:text-xl max-w-2xl mx-auto mb-10 text-on-surface-variant leading-relaxed">
            Experience the pinnacle of high-performance fitness in an exclusive environment designed for those who demand excellence in every breath.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/facility"
              className="bg-primary text-black font-label-bold px-10 py-5 btn-morph neon-glow-blue text-lg w-full sm:w-auto uppercase tracking-wider text-center"
            >
              Join The Club
            </Link>
            <Link
              href="/facility"
              className="glass-card text-on-surface font-label-bold px-10 py-5 text-lg w-full sm:w-auto uppercase tracking-wider border border-white/20 hover:bg-white/10 transition-all text-center bounce-hover"
            >
              Book Free Trial
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-0 w-full animate-bounce flex justify-center text-primary/50">
          <ChevronDown className="w-9 h-9" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-24 z-20 px-container-margin reveal-element">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="glass-card p-10 text-center bounce-hover" onMouseMove={handleMouseMove}>
            <span className="font-display text-4xl sm:text-5xl font-extrabold text-gradient-cyan block mb-2">5000+</span>
            <span className="font-label-bold text-on-surface/60 uppercase tracking-widest text-xs">Global Members</span>
          </div>
          <div className="glass-card p-10 text-center bounce-hover" onMouseMove={handleMouseMove}>
            <span className="font-display text-4xl sm:text-5xl font-extrabold text-gradient-cyan block mb-2">50+</span>
            <span className="font-label-bold text-on-surface/60 uppercase tracking-widest text-xs">Elite Trainers</span>
          </div>
          <div className="glass-card p-10 text-center bounce-hover" onMouseMove={handleMouseMove}>
            <span className="font-display text-4xl sm:text-5xl font-extrabold text-gradient-cyan block mb-2">24/7</span>
            <span className="font-label-bold text-on-surface/60 uppercase tracking-widest text-xs">Bespoke Access</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-section-gap max-w-[1200px] mx-auto px-container-margin reveal-element">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] premium-img-container rounded-[24px]">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 blur-[100px] rounded-full"></div>
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOv88R0L6ESks6TabGI-EMfsAKy7gTPu3OvtKwGYNPqril6HkQ8GptxZDPFn_PBL0bAjJ8Johu17jcLEoFxJ6ixh3IoQUfzaIlL20pm0igsNJryqWN0qDCK0A2NALgX9-1S9d4akZ929KA0q1srjG2ccmLxeWTyE77lK-SUCn0lHPSFT9MPcBsbsm8CslB-mH5TSZnc6CdQeuNOQgZmTU2WUinWpVBpnh-yv2Ykie4DQLsWA1nYlLu67yVIF2jT_fpOGsE2U0fHxgp"
              alt="Luxury fitness studio interior layout"
              fill
              className="rounded-[24px] object-cover glass-card p-2 premium-img"
            />
          </div>
          <div>
            <div className="border-l-4 border-primary pl-6 space-y-2 text-left mb-8">
              <span className="text-primary font-label-bold tracking-widest uppercase text-xs">Our Heritage</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase leading-tight text-white">THE ONYX STORY</h2>
            </div>
            <p className="font-body text-lg mb-6 text-on-surface-variant leading-relaxed">
              Founded on the principles of biomechanical precision and elite performance, Onyx Athletics is more than a gym. It is a sanctuary for high-achievers.
            </p>
            <p className="font-body text-sm sm:text-base mb-8 text-on-surface/70 leading-relaxed">
              Our philosophy merges the latest scientific advancements in sports medicine with the heritage of old-school grit. We provide a tailored ecosystem where your physical potential is engineered, not just coached. Every piece of equipment, every surface, and every instructor is curated to accelerate your evolution.
            </p>
            <ul className="space-y-4 mb-10 text-sm">
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-label-bold tracking-wider uppercase">SCIENCE-BACKED PROTOCOLS</span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-label-bold tracking-wider uppercase">EXCLUSIVE MEMBER ECOSYSTEM</span>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-label-bold tracking-wider uppercase">ULTRA-PREMIUM RECOVERY SUITES</span>
              </li>
            </ul>
            <Link
              href="/services"
              className="border-b-2 border-primary text-primary font-label-bold py-2 hover:translate-x-2 transition-transform inline-flex items-center gap-2 uppercase tracking-widest text-sm"
            >
              LEARN MORE <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Infinite Text Marquee */}
      <div className="w-full overflow-hidden py-4 bg-[#030909]">
        <div className="marquee-container">
          <div className="marquee-content">
            <div className="marquee-text">
              <span>Performance</span> <span className="highlight">•</span>
              <span>Recovery</span> <span className="highlight">•</span>
              <span>Evolution</span> <span className="highlight">•</span>
              <span>Biomechanics</span> <span className="highlight">•</span>
              <span>Strength</span> <span className="highlight">•</span>
            </div>
            <div className="marquee-text" aria-hidden="true">
              <span>Performance</span> <span className="highlight">•</span>
              <span>Recovery</span> <span className="highlight">•</span>
              <span>Evolution</span> <span className="highlight">•</span>
              <span>Biomechanics</span> <span className="highlight">•</span>
              <span>Strength</span> <span className="highlight">•</span>
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview Section */}
      <section className="py-section-gap bg-surface-container-lowest border-t border-b border-white/5 reveal-element">
        <div className="max-w-[1200px] mx-auto px-container-margin">
          <div className="border-l-4 border-primary pl-6 space-y-2 text-left mb-16">
            <span className="text-primary font-label-bold tracking-widest uppercase text-xs">Elite Ecosystem</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">Integrated Pillars</h2>
            <p className="text-on-surface-variant text-sm sm:text-base max-w-xl">Integrated performance pillars designed for radical transformation.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            
            <div className="glass-card group p-8 rounded-[24px] hover:bg-white/10 hover:-translate-y-2 transition-all duration-300" onMouseMove={handleMouseMove}>
              <div className="w-14 h-14 rounded-[16px] bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-300">
                <Activity className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="font-display text-lg font-bold mb-4 uppercase text-white">Personal Training</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">One-on-one biometric analysis and programmed coaching with elite performance specialists.</p>
            </div>

            <div className="glass-card group p-8 rounded-[24px] hover:bg-white/10 hover:-translate-y-2 transition-all duration-300" onMouseMove={handleMouseMove}>
              <div className="w-14 h-14 rounded-[16px] bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-300">
                <Dumbbell className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="font-display text-lg font-bold mb-4 uppercase text-white">Strength &amp; Bio</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Advanced resistance training focusing on power, hypertrophy, and mechanical efficiency.</p>
            </div>

            <div className="glass-card group p-8 rounded-[24px] hover:bg-white/10 hover:-translate-y-2 transition-all duration-300" onMouseMove={handleMouseMove}>
              <div className="w-14 h-14 rounded-[16px] bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-300">
                <Zap className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="font-display text-lg font-bold mb-4 uppercase text-white">Functional High</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">High-intensity metabolic conditioning designed to maximize VO2 max and explosive energy.</p>
            </div>

            <div className="glass-card group p-8 rounded-[24px] hover:bg-white/10 hover:-translate-y-2 transition-all duration-300" onMouseMove={handleMouseMove}>
              <div className="w-14 h-14 rounded-[16px] bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-300">
                <Sparkles className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
              </div>
              <h3 className="font-display text-lg font-bold mb-4 uppercase text-white">Elite Recovery</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Infrared saunas, cold plunge protocols, and compression therapy for optimal regeneration.</p>
            </div>
            
          </div>
        </div>
      </section>

      {/* Mobile App Promo */}
      <section className="py-section-gap overflow-hidden reveal-element">
        <div className="max-w-[1200px] mx-auto px-container-margin">
          <div className="glass-card rounded-[24px] p-8 sm:p-12 lg:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16 bg-white/5" onMouseMove={handleMouseMove}>
            <div className="flex-1 z-10 text-left">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase mb-6 leading-tight text-white">
                YOUR <span className="text-primary">PERFORMANCE</span> IN YOUR POCKET
              </h2>
              <p className="font-body text-base sm:text-lg text-on-surface-variant mb-10 leading-relaxed">
                Track your metrics, book sessions, and access custom nutrition plans through our encrypted member portal. Total control over your journey, anywhere in the world.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white/10 border border-white/20 px-8 py-4 rounded-[16px] flex items-center gap-3 hover:bg-white/20 transition-all bounce-click">
                  <span className="material-symbols-outlined text-3xl">apps</span>
                  <div className="text-left">
                    <p className="text-[9px] uppercase font-bold text-on-surface/50 leading-none">Download on the</p>
                    <p className="font-bold text-base leading-none mt-1 text-white">App Store</p>
                  </div>
                </button>
                <button className="bg-white/10 border border-white/20 px-8 py-4 rounded-[16px] flex items-center gap-3 hover:bg-white/20 transition-all bounce-click">
                  <span className="material-symbols-outlined text-3xl">play_books</span>
                  <div className="text-left">
                    <p className="text-[9px] uppercase font-bold text-on-surface/50 leading-none">Get it on</p>
                    <p className="font-bold text-base leading-none mt-1 text-white">Google Play</p>
                  </div>
                </button>
              </div>
            </div>
            <div className="flex-1 relative flex justify-center w-full aspect-square md:aspect-auto md:h-[400px]">
              <div className="absolute w-[300px] h-[300px] bg-primary/30 rounded-full blur-[120px] -z-10 animate-pulse"></div>
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD98AB-_zRCeIFlz2HdthqlOsWrvyfHMMSobiTQhBC9VwHkpgVU9XeYhSGyZe79MjllXAQjCt3crzNmzzRw6MSinFDOsY1CzlbltZolhj4rEJEHZGBWCHF31CMJyBUL15gmGdfWao2xEbRsJY5ZUToOXQK4FTg9nhjPxr-y00JSMOb2kOjorNaiCbinQ1UuX8xbv0Pxne7vx3imoHm46gX7AecW9z03STPdWWt1ymsgCV5UQ9Jh5wKe8At5tDwl5_XIcT4rA_QtC2rI"
                alt="Smartphone app displaying custom metric dashboard"
                fill
                className="object-contain drop-shadow-[0_20px_50px_rgba(0,122,255,0.4)] rotate-12 hover:rotate-0 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-section-gap px-container-margin overflow-hidden reveal-element">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div className="border-l-4 border-primary pl-6 space-y-2 text-left">
              <span className="text-primary font-label-bold tracking-widest uppercase text-xs">Testimonials</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                SUCCESS STORIES
              </h2>
              <p className="text-on-surface-variant text-sm">Real transformations from our global community.</p>
            </div>
            
            {/* Nav Arrows for Mobile view */}
            <div className="flex gap-4 md:hidden">
              <button
                onClick={prevTestimonial}
                disabled={activeSlide === 0}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary transition-all bounce-click disabled:opacity-30 disabled:pointer-events-none group"
              >
                <ChevronLeft className="w-5 h-5 text-white group-hover:text-black transition-colors" />
              </button>
              <button
                onClick={nextTestimonial}
                disabled={activeSlide === testimonials.length - 1}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary transition-all bounce-click disabled:opacity-30 disabled:pointer-events-none group"
              >
                <ChevronRight className="w-5 h-5 text-white group-hover:text-black transition-colors" />
              </button>
            </div>
          </div>

          {/* Testimonial slider for mobile, grid for desktop */}
          <div className="w-full overflow-hidden">
            <div
              className="flex md:grid md:grid-cols-3 gap-6 md:gap-gutter transition-transform duration-500 ease-out md:transform-none"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="w-full flex-shrink-0 md:w-auto md:flex-shrink-1 glass-card p-6 bounce-hover border border-white/5 text-left"
                  onMouseMove={handleMouseMove}
                >
                  <div className="relative w-full aspect-square rounded-[16px] overflow-hidden mb-6 premium-img-container">
                    <Image
                      src={t.image}
                      alt={`Portrait of ${t.name}`}
                      fill
                      className="object-cover premium-img"
                    />
                  </div>
                  <div>
                    <p className="font-body text-on-surface-variant mb-6 italic text-sm leading-relaxed">
                      "{t.quote}"
                    </p>
                    <div>
                      <h4 className="font-bold text-lg text-on-surface">{t.name}</h4>
                      <p className="text-[10px] uppercase tracking-widest text-primary font-bold">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
