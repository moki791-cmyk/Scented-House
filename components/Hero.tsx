import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="top" className="relative pt-[clamp(120px,18vw,200px)] pb-12 z-10">
      {/* Glow Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-white/[0.03] blur-[120px] rounded-full" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] bg-white/[0.02] blur-[100px] rounded-full" />
      </div>

      <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)] relative">
        <div className="flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-muted2 mb-6">
          <span className="w-11 h-[1px] bg-white/20" />
          <span>Fragrance house • Brand incubator</span>
        </div>

        <h1 className="text-[clamp(44px,6.2vw,92px)] leading-[0.95] tracking-tight text-txt font-light">
          A Scented <br />
          <span className="font-serif italic text-white/90 font-semibold">House</span> <br />
          approach
        </h1>

        <p className="mt-8 max-w-[680px] text-[clamp(15px,1.15vw,18px)] leading-relaxed text-muted">
          Scented House creates fragrance brands like "products". 
          We engineer the concept, scent direction, packaging, digital experience, and launch assets 
          into a single system to scale multiple sub-brands rapidly and consistently.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#brands" className="inline-flex items-center justify-center rounded-full px-6 py-3 text-[11px] tracking-[0.32em] uppercase border border-white bg-white text-black hover:bg-white/90 transition-all">
            Explore brands
          </a>
          <a href="#studio" className="inline-flex items-center justify-center rounded-full px-6 py-3 text-[11px] tracking-[0.32em] uppercase border border-white/15 text-muted hover:border-white/35 hover:text-white transition-all">
            Brand studio
          </a>
        </div>

        <div className="mt-20 flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-muted2 animate-pulse">
          <span>Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
};