import React from 'react';

export const Manifesto: React.FC = () => {
  return (
    <section id="manifesto" className="py-[clamp(46px,6.5vw,82px)] border-t border-white/10 relative z-10 backdrop-blur-sm bg-bg/40">
      <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)]">
        <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-8">
          
          <div>
            <div className="text-[11px] tracking-[0.35em] uppercase text-muted2">Manifesto</div>
            <h2 className="mt-4 text-[clamp(22px,2.2vw,30px)] font-semibold tracking-tight text-txt">
              Where different is the standard.
            </h2>
            <p className="mt-4 text-muted max-w-[760px] leading-relaxed">
              We create the "Scent" and "Identity" of a brand with a minimal, editorial sensibility.
              Every sub-brand is architected on the same operating system—rules, guides, assets, launch structures—so they can scale rapidly.
            </p>
          </div>

          <div className="bg-panel border border-white/10 rounded-[28px] p-8 backdrop-blur-md">
            <div className="text-[11px] tracking-[0.35em] uppercase text-muted2 mb-4">What we deliver</div>
            <ul className="space-y-4">
              {['Scent DNA (notes, mood, keywords)', 'Packaging rules (type, layout, materials)', 'Content kit (shots, reels, copy)', 'Retail assets (labels, barcodes, specs)'].map((item, i) => (
                <li key={i} className="text-sm text-white/80 pb-3 border-b border-dashed border-white/10 last:border-0 last:pb-0">
                  • {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};