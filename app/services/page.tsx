"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { RotateCcw, Utensils, ShieldCheck, Play, Star, Zap } from "lucide-react";

export default function Services() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  // Intersection Observer for scroll animations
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
      <section className="max-w-[1200px] mx-auto px-container-margin mb-section-gap reveal-element active">
        <div className="relative rounded-[24px] overflow-hidden h-[360px] sm:h-[400px] flex items-center p-6 sm:p-12 glass-card">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2NLQeLwJ1JXijKkWsrx8uRZ111BZ-eg_t1MMhIr4S5abNLONMWqcenjgDSPIOFvv-srpsVf24keB-wohj9SzF2esItpOQx-0rOmkTGXe7tcxZ64Gxgq7wb9iC4zIAMAeYoQGLfgJbEkadZLrkPofMcq6E0lTRrrCsnRqhszLhaJSjSd3teuclxgNXF45oMWwswF60GmYNs1pMt_Lc-QSbuPunFvPMhujOE8yuWVtBQHDkXL4njpaajjjg6ndq9roFLIyPaGGKnIxD"
              alt="Cinematic luxury gym interior layout at night"
              fill
              className="object-cover opacity-30"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-2xl text-left border-l-4 border-primary pl-6 space-y-4">
            <span className="text-primary font-label-bold tracking-[0.2em] uppercase text-xs sm:text-sm">
              Precision Engineering
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black leading-none uppercase text-white">
              ELITE PERFORMANCE SERVICES
            </h1>
            <p className="font-body text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Unlocking the peak of human potential through science-backed recovery, bespoke nutrition, and relentless training protocols.
            </p>
          </div>
        </div>
      </section>

      {/* Core Specializations Bento Grid */}
      <section className="max-w-[1200px] mx-auto px-container-margin mb-section-gap bento-showcase reveal-element">
        <div className="border-l-4 border-primary pl-6 space-y-2 text-left mb-10">
          <span className="text-primary font-label-bold tracking-widest uppercase text-xs">Our Offerings</span>
          <h2 className="font-display text-3xl font-extrabold uppercase text-white">CORE SPECIALIZATIONS</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          
          {/* Recovery & Wellness (Col 7) */}
          <div className="md:col-span-7 glass-card p-8 group hover:bg-white/10 flex flex-col justify-between bounce-hover text-left" onMouseMove={handleMouseMove}>
            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <RotateCcw className="w-10 h-10 text-accent-cyan mb-4" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white">Recovery &amp; Wellness</h3>
                </div>
                <span className="bg-accent-blue/15 text-accent-blue border border-accent-blue/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Level 04
                </span>
              </div>
              <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed mb-8">
                Our recovery lab utilizes cryotherapy, hyperbaric oxygen, and advanced lymphatic drainage to accelerate tissue repair and optimize neural reset. Designed for those who demand the fastest turnaround between sessions.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6 mt-auto">
              <div>
                <div className="text-accent-cyan font-display text-2xl sm:text-3xl font-black">30%</div>
                <div className="text-[9px] text-on-surface/50 uppercase font-bold tracking-tighter mt-1">Faster Repair</div>
              </div>
              <div>
                <div className="text-accent-cyan font-display text-2xl sm:text-3xl font-black">-40m</div>
                <div className="text-[9px] text-on-surface/50 uppercase font-bold tracking-tighter mt-1">Inflammation</div>
              </div>
              <div>
                <div className="text-accent-cyan font-display text-2xl sm:text-3xl font-black">98%</div>
                <div className="text-[9px] text-on-surface/50 uppercase font-bold tracking-tighter mt-1">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Nutrition Coaching (Col 5) */}
          <div className="md:col-span-5 glass-card p-8 flex flex-col relative overflow-hidden group bounce-hover text-left" onMouseMove={handleMouseMove}>
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDV7XaBCEtElI6eYMmnMWcM8M0JRh9VY7rYjfra0VbJrxdvSAcB2Lkp2uQFhyVPkGXyzdhfi8sFZW_lcFSP7czJp-kRsWPMX-Bxd-0qYsRAiQ9XN1WrDrFh95u1ulZKUuuimLWGTIAGOdgK4mxySFvxoEZ16ba59C-10L5OmmJdutQLf68zM5M3C8ZheU4Wyuy3DPAe0PzF9k4JpfLeq5PHdte4pwB_pUup96c0E12i1Ap_PHyardEMWtlQUnNM7RbtD7lEHOqEfUm"
              alt="Healthy athletic prep meal mockup"
              fill
              className="object-cover opacity-20 premium-img"
            />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <Utensils className="w-10 h-10 text-accent-cyan mb-4" />
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase mb-4 text-white">Nutrition Coaching</h3>
                <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6">
                  Bio-individual meal programming supported by real-time metabolic testing and micronutrient analysis. Fueling performance from the inside out.
                </p>
              </div>
              <div className="mt-auto">
                <ul className="space-y-3 mb-6 text-xs font-bold tracking-wider text-white">
                  <li className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                    METABOLIC DATA ANALYSIS
                  </li>
                  <li className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                    DNA-BASED DIETARY PLANNING
                  </li>
                </ul>
                <Link
                  href="/facility"
                  className="w-full text-center py-3 bg-white/5 border border-white/20 hover:bg-white/10 transition-colors uppercase font-label-bold text-xs rounded-lg block text-white"
                >
                  View Protocols
                </Link>
              </div>
            </div>
          </div>

          {/* Athletic Performance (Col 12) */}
          <div className="md:col-span-12 glass-card p-6 sm:p-10 rounded-[24px] flex flex-col lg:flex-row gap-8 items-center bounce-hover text-left" onMouseMove={handleMouseMove}>
            <div className="flex-1 order-2 lg:order-1">
              <Zap className="w-10 h-10 text-accent-cyan mb-4" />
              <h3 className="font-display text-2xl font-bold mb-4 uppercase text-white">Elite Athletic Performance</h3>
              <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6">
                Our flagship training modality focuses on explosive power, reactive agility, and sustained metabolic conditioning. We don't just train athletes; we build elite specimens using the same technology found in professional sports organizations.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="bg-surface-container px-4 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase border border-white/5 text-white">
                  Biomechanical Video Analysis
                </span>
                <span className="bg-surface-container px-4 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase border border-white/5 text-white">
                  VBT Training
                </span>
                <span className="bg-surface-container px-4 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase border border-white/5 text-white">
                  Force Plate Profiling
                </span>
              </div>
            </div>
            
            <div className="flex-1 order-1 lg:order-2 w-full aspect-video relative rounded-lg overflow-hidden border border-white/10 premium-img-container">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3DsvISp8drcZQmHsq4abKMtpDOA-rw4kBe9f2CjFinlCUKivOYdLCAnqsZhvY1Q23fO-9m7_I8HOMsSyeby-e8KMtV_FfU_RP9HN65-teLtk94V5HxYeQlQ2vPtGxLNbO1-j6_eCx3BXbIlY5Krmg8lljuoeS9-Thm85v9ihnqlvmMg2ekvr_WrMcnzuiCOE9zhnHWvFXou9GuH35zt5ghf23cNlI7owpMSjb0p6aGTQgwLukZpYuhAOWFTk0Gl9vlzjbzb3qkzHN"
                alt="High-intensity athletic box jumping spotlight shot"
                fill
                className="object-cover premium-img"
              />
              <div className="absolute inset-0 bg-accent-blue/10 flex items-center justify-center">
                <a href="#" className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white fill-current translate-x-[2px]" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Success Stories: Before & After */}
      <section className="bg-surface-container-lowest py-section-gap border-t border-b border-white/5 reveal-element">
        <div className="max-w-[1200px] mx-auto px-container-margin">
          <div className="border-l-4 border-primary pl-6 space-y-2 text-left mb-16">
            <span className="text-primary font-label-bold tracking-widest uppercase text-xs">Proven Results</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              THE ONYX RESULT
            </h2>
            <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Real people, unparalleled commitment, and the data to prove the evolution of their performance.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Transformation 1 */}
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] rounded-[16px] overflow-hidden border border-white/10 group premium-img-container">
                  <div className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-md text-[9px] font-bold tracking-widest uppercase text-white">
                    Phase 01
                  </div>
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAI0tPtFr0hNrlZV31OcOpmVWr-NduZ82o32uiGUNZSf8Zqpy-fIq4I-heCR30dthGgPw7ZrxOVM80TUUcqi3FbizsCiiyaX9jpZo5diU8DoYLZtEz9NlIUFfpCr1V5sn9OvqIP6YCVem3qoqiSgR_rhFMFegtSNQmmKHCZb3EvyKTYvmeHEfEJHDoaFVWmywz-L_eLEU7p-QxUOoTqGjDT5UZ3h2fF8Aq8YfpYqHlobVusGXurx4nOyQhLIVWnWrOuU4LE_EhVt_IP"
                    alt="Marcus Chen transformation starting phase"
                    fill
                    className="object-cover grayscale brightness-75 premium-img"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-[16px] overflow-hidden border-2 border-accent-blue/50 group premium-img-container">
                  <div className="absolute top-4 left-4 z-10 bg-accent-blue px-3 py-1 rounded-md text-[9px] font-bold tracking-widest uppercase text-black">
                    Phase 03
                  </div>
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUKQDerNYUv6bL0WxEuBqiQAO4qsqJCsUQM83QyQNk9IjLIiV5ibRqe_mEYW7RodXOZ5lSPd1RD0PRjV6-gEIuNdcQ0eDf-BAo3jFhC7uhTEQA5mG5Pd2yKKlJdA7AMPcmfvmIAY7FSpim0Mp8gqs_5ALpGKh1lQ6GyN2S6h1EnevOAAVnNrrRWuIm904f9LFZ-6XPox5M0S16lgx9XNHzkDCD1CED_gBG-8S8aAgeHRRPb7EW8cZkACfCjDuSeskwxugAtjtt5PCp"
                    alt="Marcus Chen transformation final phase"
                    fill
                    className="object-cover premium-img"
                  />
                </div>
              </div>
              
              <div className="glass-card p-8 flex flex-col justify-between h-full text-left" onMouseMove={handleMouseMove}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-bold uppercase text-on-surface">Marcus Chen</h4>
                    <span className="text-on-surface/50 text-[10px] font-bold uppercase tracking-wider block mt-1">
                      Platinum Membership | 12 Months
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-accent-cyan font-display text-2xl font-black">-12%</div>
                    <div className="text-[9px] text-on-surface/50 uppercase font-bold tracking-tighter">Body Fat</div>
                  </div>
                </div>
                <p className="font-body text-sm text-on-surface-variant italic leading-relaxed mb-6">
                  "The precision at Onyx Athletics is what changed the game for me. It's not just working out; it's a scientific approach to how I move, eat, and recover. I've never performed at this level in my professional life or in the gym."
                </p>
                <div className="flex items-center gap-1 text-accent-cyan">
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                </div>
              </div>
            </div>
            
            {/* Transformation 2 */}
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] rounded-[16px] overflow-hidden border border-white/10 group premium-img-container">
                  <div className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-md text-[9px] font-bold tracking-widest uppercase text-white">
                    Phase 01
                  </div>
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhFm27lTxk6sQ_gc_oqZzIdgMHNnFXU24BhI8S1WZzOuzSi7TJQJmkvYLaoq7cpR2TJIiGnjBm26KFyx_Riwv298MiM6XLTKYZzeDuMic4jc5KROaame06ZgjZsrF1UZcu39m5eABAdkei2vwG6Spz7LOkSI0cNMn1cGbkG4Ku06E1FGc5-vlLBmLsob8PklEnkhB8YdWp7BY53nW4_QVe3Jd2tmQ6OU1a1nWKsGtX0UKsybKephKgITVqMd14keRES8tR7ePf-Kec"
                    alt="Sarah Jenkins transformation starting phase"
                    fill
                    className="object-cover grayscale brightness-75 premium-img"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-[16px] overflow-hidden border-2 border-accent-blue/50 group premium-img-container">
                  <div className="absolute top-4 left-4 z-10 bg-accent-blue px-3 py-1 rounded-md text-[9px] font-bold tracking-widest uppercase text-black">
                    Phase 03
                  </div>
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGmm4Vts3W2_izQhQWYChKkCH6OUF7ED6o_K5cgPOAzt8bJekK8CIy5YL21FB6gGzfl5guYs_CbQdK5WQMyI28fjERhUi6LGR-xJ1hUg5K63EOykMpSw742OlF0CXFXHxOHfC9xb24EK3ioeiTBvQA9axySbe6HG8xlnFiNEyRjvcgWPZSphfLixtZ2Vu44EeDzljUX0n4ng3BSlO3XRv3FvBpWamPrUmp-clsvJRx8TLhsFsJPQf_tg2WRJYezUol4nssj1HUCpvt"
                    alt="Sarah Jenkins transformation final phase"
                    fill
                    className="object-cover premium-img"
                  />
                </div>
              </div>
              
              <div className="glass-card p-8 flex flex-col justify-between h-full text-left" onMouseMove={handleMouseMove}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-bold uppercase text-on-surface">Sarah Jenkins</h4>
                    <span className="text-on-surface/50 text-[10px] font-bold uppercase tracking-wider block mt-1">
                      Elite Athlete | 6 Months
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-accent-cyan font-display text-2xl font-black">+24kg</div>
                    <div className="text-[9px] text-on-surface/50 uppercase font-bold tracking-tighter">Max Power Load</div>
                  </div>
                </div>
                <p className="font-body text-sm text-on-surface-variant italic leading-relaxed mb-6">
                  "The recovery protocols are the secret weapon here. I can push harder during sessions knowing the team has my regeneration programmed to the minute. My vertical jump has increased by 4 inches in just 6 months."
                </p>
                <div className="flex items-center gap-1 text-accent-cyan">
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                  <Star className="w-4 h-4 fill-current text-accent-cyan" />
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-[1200px] mx-auto px-container-margin mt-section-gap reveal-element">
        <div className="glass-card border border-primary/30 bg-surface-container-low rounded-[24px] p-12 text-center relative overflow-hidden shadow-[0_0_48px_rgba(207,255,0,0.15)]">
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
          <div className="relative z-10">
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-black mb-6 uppercase text-white">Your <span className="text-primary">Evolution</span> Starts Now.</h2>
            <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-xl mx-auto mb-10 leading-relaxed">
              Access the most advanced human performance facility in the city. Private tours by appointment only.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/facility" className="bg-primary text-black font-label-bold px-10 py-4 rounded-lg hover:scale-105 transition-all uppercase text-sm tracking-wider text-center">
                Apply for Membership
              </Link>
              <Link href="/facility" className="border border-primary/40 text-primary font-label-bold px-10 py-4 rounded-lg hover:bg-primary/10 transition-all uppercase text-sm tracking-wider text-center">
                Talk to a Coach
              </Link>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
