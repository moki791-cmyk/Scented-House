import React, { FormEvent, useState } from 'react';

const partners = [
  "Concept Hotels", "Boutique Retail", "Creators", "Auto / Lifestyle",
  "Beauty Labs", "Design Partners", "Distributors", "Launch Teams"
];

const stats = [
  { val: "18", label: "Brands incubated" },
  { val: "62", label: "Launch asset kits" },
  { val: "9", label: "Global partners" },
  { val: "120+", label: "Product SKUs supported" },
];

export const Footer: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToastMessage("Opening your mail client...");
    setTimeout(() => {
      window.location.href = "mailto:hello@scented.house?subject=Inquiry";
      setToastMessage(null);
    }, 1500);
  };

  return (
    <>
      {/* Trusted Partners */}
      <section className="py-[clamp(46px,6.5vw,82px)] border-t border-white/10 relative z-10 bg-panel backdrop-blur-sm">
        <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[11px] tracking-[0.35em] uppercase text-muted2">Trusted by</div>
              <h2 className="mt-3 text-[clamp(22px,2.2vw,30px)] font-semibold tracking-tight text-txt">Partners & collaborators</h2>
              <p className="mt-2 text-sm text-muted2">Placeholders for example.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {partners.map(p => (
              <div key={p} className="border border-white/10 bg-[#0b0b0b] rounded-[18px] py-5 px-4 text-center text-[10px] tracking-[0.25em] uppercase text-white/60 hover:text-white/90 transition-colors cursor-default">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-[clamp(46px,6.5vw,82px)] border-t border-white/10 relative z-10 backdrop-blur-sm bg-bg/40">
        <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)]">
           <div className="text-[11px] tracking-[0.35em] uppercase text-muted2">Recognitions</div>
           <h2 className="mt-3 text-[clamp(22px,2.2vw,30px)] font-semibold tracking-tight text-txt mb-6">Numbers that signal momentum.</h2>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {stats.map(s => (
               <div key={s.label} className="border border-white/10 bg-[#0b0b0b] rounded-[20px] p-6 hover:border-white/20 transition-colors">
                 <b className="block text-4xl tracking-tight font-light text-white">{s.val}</b>
                 <span className="block mt-3 text-[10px] tracking-[0.3em] uppercase text-muted2">{s.label}</span>
               </div>
            ))}
           </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-[clamp(46px,6.5vw,82px)] border-t border-white/10 relative z-10 backdrop-blur-sm bg-bg/40">
        <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)]">
          <div className="bg-[#0b0b0b] border border-white/10 rounded-[28px] p-6 md:p-10 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-[11px] tracking-[0.35em] uppercase text-muted2">Contact</div>
              <h2 className="mt-4 text-[clamp(22px,2.2vw,30px)] font-semibold tracking-tight text-txt">
                How about we do a thing or two, <span className="text-white/70">together</span>.
              </h2>
              
              <form onSubmit={handleSubmit} className="mt-8 grid md:grid-cols-2 gap-3">
                <input required placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded-[18px] px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-white/30" />
                <input required type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-[18px] px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-white/30" />
                <input required placeholder="Project type (Incubation / Private Label / Collaboration)" className="md:col-span-2 w-full bg-white/5 border border-white/10 rounded-[18px] px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-white/30" />
                <textarea required placeholder="Message" className="md:col-span-2 min-h-[140px] w-full bg-white/5 border border-white/10 rounded-[18px] px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30 transition-colors resize-y placeholder:text-white/30" />
                
                <button type="submit" className="md:col-span-2 bg-white text-black font-semibold text-[11px] tracking-[0.32em] uppercase rounded-[18px] py-3 hover:bg-white/90 transition-colors">
                  Send inquiry
                </button>
              </form>
              <div className="mt-4 text-xs text-muted2 text-center leading-relaxed">
                * This connects to your mail client. No server required for this demo. <br/>
                Email: <span className="text-white/60">hello@scented.house</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t border-white/10 relative z-10 bg-[#0a0a0a] text-muted2 text-[10px] tracking-[0.3em] uppercase">
        <div className="max-w-[1160px] mx-auto px-[clamp(18px,3.2vw,28px)] flex flex-wrap justify-between gap-4">
          <span>© {new Date().getFullYear()} Scented House</span>
          <div className="flex flex-wrap gap-6">
            <a href="#manifesto" className="hover:text-white transition-colors">Manifesto</a>
            <a href="#brands" className="hover:text-white transition-colors">Brands</a>
            <a href="#studio" className="hover:text-white transition-colors">Studio</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* Toast */}
      <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/90 text-black px-4 py-2 rounded-full text-[11px] tracking-widest uppercase shadow-xl transition-all duration-300 pointer-events-none z-50 ${toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {toastMessage}
      </div>
    </>
  );
};