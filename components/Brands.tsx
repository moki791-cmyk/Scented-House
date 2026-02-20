import React from 'react';
import { Brand } from '../types';
import { ArrowRight } from 'lucide-react';

const featuredBrands: Brand[] = [
  { id: 1, name: "Scented House", meta: "House ● Brand △ Strategy ⁂ Craft", desc: "The signature system — refined essentials." },
  { id: 2, name: "Nocturne Lab", meta: "Night ● Scent △ Direction ⁂ Editorial", desc: "Dark, sensual blends for city nights." },
  { id: 3, name: "Market Botanica", meta: "Fresh ● Identity △ Packaging ⁂ Retail", desc: "Fruits & green botanicals, modern market mood." },
  { id: 4, name: "Velvet Resin", meta: "Warm ● Craft △ Visual ⁂ Launch", desc: "Amber, woods, smoky resins — velvet depth." },
  { id: 5, name: "OQUIDO (Sample)", meta: "Spray ● Content △ Design ⁂ Campaign", desc: "Room spray line built for short-form virality." },
];

export const Brands: React.FC = () => {
  return (
    <section id="brands" className="py-[clamp(46px,6.5vw,82px)] border-t border-white/10 relative z-10 backdrop-blur-sm bg-bg/40">
      <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)]">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] tracking-[0.35em] uppercase text-muted2">Featured brands</div>
            <h2 className="mt-4 text-[clamp(22px,2.2vw,30px)] font-semibold tracking-tight text-txt">
              Elevating scent brands in unexpected ways.
            </h2>
            <p className="mt-3 text-muted max-w-[600px]">
              Structured as a list to accommodate a growing roster of sub-brands.
            </p>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.35em] uppercase text-muted border border-white/15 rounded-full px-5 py-3 hover:text-white hover:border-white/30 transition-all whitespace-nowrap">
            Start a project
          </a>
        </div>

        <div className="grid gap-3">
          {featuredBrands.map((b, i) => (
            <div 
              key={b.id}
              className="group bg-panel border border-white/10 rounded-[20px] p-5 md:p-6 transition-all hover:bg-white/[0.08] cursor-pointer"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[12px] tracking-[0.35em] text-muted2">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-lg font-semibold text-txt group-hover:text-white transition-colors">
                    {b.name}
                  </span>
                </div>
                <span className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-muted2">
                  {b.meta}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {b.desc}
              </p>
              <div className="mt-4 flex items-center gap-2 text-[10px] tracking-[0.35em] uppercase text-muted2 group-hover:text-white/90 transition-colors">
                <span>View details</span>
                <ArrowRight size={12} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <a href="#contact" className="w-full flex justify-center items-center gap-2 text-[11px] tracking-[0.35em] uppercase text-muted border border-white/15 rounded-full px-5 py-3 hover:text-white hover:border-white/30 transition-all">
            Start a project
          </a>
        </div>

      </div>
    </section>
  );
};