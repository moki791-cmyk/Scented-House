import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Brands', href: '#brands' },
  { label: 'Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.querySelector(item.href));
      const scrollPos = window.scrollY + 100;

      sections.forEach(section => {
        if (section instanceof HTMLElement) {
          if (section.offsetTop <= scrollPos && (section.offsetTop + section.offsetHeight) > scrollPos) {
            setActiveSection('#' + section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/70 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group">
          <span className="w-[30px] h-[30px] rounded-full border border-white/15 bg-white/5 group-hover:bg-white/10 transition-colors shadow-inner" />
          <span className="text-[11px] tracking-[0.35em] uppercase text-muted font-medium">Scented House</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-[11px] tracking-[0.32em] uppercase transition-colors relative py-2 ${
                activeSection === item.href ? 'text-txt' : 'text-muted2 hover:text-txt'
              }`}
            >
              {item.label}
              {activeSection === item.href && (
                <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/25" />
              )}
            </a>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a href="#contact" className="hidden md:block text-[11px] tracking-[0.32em] uppercase border border-white/15 px-4 py-2.5 rounded-full text-muted hover:border-white/35 hover:text-txt transition-all">
            Inquire
          </a>
          <button 
            className="md:hidden text-muted hover:text-txt"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-[#0a0a0a] border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-[13px] tracking-[0.32em] uppercase text-muted hover:text-txt"
            >
              {item.label}
            </a>
          ))}
          <a 
             href="#contact" 
             onClick={() => setMobileMenuOpen(false)}
             className="text-center text-[11px] tracking-[0.32em] uppercase border border-white/15 px-4 py-3 rounded-full text-muted hover:border-white/35 hover:text-txt transition-all"
          >
            Inquire
          </a>
        </div>
      )}
    </header>
  );
};