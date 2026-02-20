import React from 'react';
import { SpotlightBackground } from './components/SpotlightBackground';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Brands } from './components/Brands';
import { Studio } from './components/Studio';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-txt font-sans selection:bg-white/20 selection:text-white">
      {/* 
        The SpotlightBackground is fixed at z-0. 
        All other sections have relative positioning and z-10 to sit on top of it.
        We use semi-transparent backgrounds on sections to let the spotlight bleed through subtly,
        or keep sections sparse.
      */}
      <SpotlightBackground />
      
      <div className="relative z-10 flex flex-col">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Manifesto />
          <Brands />
          <Studio />
        </main>
        <Footer />
      </div>
    </div>
  );
}