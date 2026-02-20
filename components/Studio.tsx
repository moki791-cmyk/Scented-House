import React from 'react';
import { Service } from '../types';

const services: string[] = [
  "Brand Identity", "Scent Direction", "Packaging System", "Digital Experiences", "UX/UI",
  "Content Kit", "Retail Assets", "Launch Strategy", "Collaboration Drops"
];

export const Studio: React.FC = () => {
  return (
    <>
      <section id="studio" className="py-[clamp(46px,6.5vw,82px)] border-t border-white/10 relative z-10 backdrop-blur-sm bg-bg/40">
        <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)]">
          <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-12">
            
            <div>
              <div className="text-[11px] tracking-[0.35em] uppercase text-muted2">Brand studio</div>
              <h2 className="mt-4 text-[clamp(22px,2.2vw,30px)] font-semibold tracking-tight text-txt">
                We build brands like products—fast, consistent, shippable.
              </h2>
              <p className="mt-4 text-muted leading-relaxed max-w-[480px]">
                New brand incubation, Private Label (ODM/OEM), or Collaboration Drops (Capsule Launch).
                We architect the fastest path to launch based on your objective.
              </p>
            </div>

            <div className="grid gap-3">
              {[
                { title: 'Incubation', desc: 'Concept → Scent direction → Packaging → Launch kit' },
                { title: 'Private Label', desc: 'Verified base + Custom story/design for rapid market entry' },
                { title: 'Collaboration', desc: 'Capsule drops with Hotels, Boutiques, Creators, & Lifestyle partners' }
              ].map((card) => (
                <div key={card.title} className="bg-panel border border-white/10 rounded-[22px] p-6 hover:bg-white/[0.08] transition-colors">
                  <div className="text-[11px] tracking-[0.35em] uppercase text-muted2">{card.title}</div>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <section id="services" className="py-[clamp(46px,6.5vw,82px)] border-t border-white/10 relative z-10 backdrop-blur-sm bg-bg/40">
        <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)]">
          <div className="text-[11px] tracking-[0.35em] uppercase text-muted2">Services</div>
          <h2 className="mt-4 text-[clamp(22px,2.2vw,30px)] font-semibold tracking-tight text-txt">
            A full stack for scent brands.
          </h2>
          <p className="mt-3 text-muted max-w-[600px] mb-8">
            Mix and match what you need. (Branding only / Web only / Packaging only, etc.)
          </p>

          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <span key={s} className="px-4 py-2.5 rounded-full border border-white/10 bg-white/[0.06] text-[10px] md:text-[11px] tracking-[0.25em] uppercase text-white/80 hover:bg-white/10 transition-colors cursor-default">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};