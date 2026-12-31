import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowUp, Instagram, MessageCircle, Play } from 'lucide-react';
import { ThreeBackground } from './components/ThreeBackground';
import { Navbar } from './components/Navbar';

gsap.registerPlugin(ScrollTrigger);

const ELFSIGHT_URL = 'https://8c1ee27a19514a7aa92b6ae47f747ce5.elf.site';
const INSTA_URL = 'https://www.instagram.com/honey.250t/';
const REELS_URL = 'https://www.instagram.com/honey.250t/reels/';
const DM_URL = 'https://ig.me/m/honey.250t';

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <div className="min-h-screen relative">
      <div className="bg-atmosphere" />
      <div className="grid-overlay" />
      <ThreeBackground />
      <Navbar />

      {/* 1. Hero Section */}
      <section id="hero" className="min-h-[calc(100vh-76px)] px-[6%] py-16 flex flex-col items-center justify-center text-center max-w-6xl mx-auto">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-36 h-36 md:w-40 md:h-40 rounded-full p-1.5 bg-gradient-to-tr from-[#e63950] via-[#ff6b7f]/40 to-transparent shadow-[0_0_55px_rgba(230,57,80,0.3)] mb-6"
        >
          <img src="./dp.png" alt="HONEY.250T Logo" className="w-full h-full object-cover rounded-full bg-[#08080b]" />
        </motion.div>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="font-tech uppercase tracking-[0.35em] text-[#ff6b7f] text-sm md:text-base mb-3"
        >
          RIDE. EXPLORE. CREATE.
        </motion.div>

        <motion.h1
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="font-display font-black text-4xl sm:text-5xl md:text-7xl tracking-wide leading-tight mb-5"
        >
          HONEY.250T
          <span className="block bg-gradient-to-r from-[#e63950] via-[#ff8a9a] to-[#e63950] bg-clip-text text-transparent">
            PULSAR N250
          </span>
        </motion.h1>

        <motion.p
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="text-[#b4b2be] max-w-2xl text-sm md:text-base mb-8"
        >
          Official digital garage of <strong className="text-white">@honey.250t</strong> — built with React, TypeScript, Tailwind CSS, Three.js, GSAP, Framer Motion, and Lenis.
        </motion.p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a href={INSTA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-tech font-bold uppercase tracking-wider bg-gradient-to-r from-[#e63950] to-[#9e1a2e] text-white shadow-[0_10px_28px_rgba(230,57,80,0.3)] hover:scale-[1.03] transition-transform">
            <Instagram size={18} /> Follow For Rides &amp; Reels
          </a>
          <a href="#feed" className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-tech font-bold uppercase tracking-wider border border-white/25 bg-white/5 hover:border-[#ff6b7f] transition-colors">
            View Live Feed ↓
          </a>
        </div>
      </section>

      {/* 2. About Section */}
      <section id="about" className="px-[6%] py-20 max-w-6xl mx-auto gsap-reveal">
        <span className="inline-block font-tech uppercase tracking-[0.2em] text-xs font-bold text-[#ff6b7f] border border-[#ff6b7f]/35 bg-[#e63950]/10 px-4 py-1 rounded-full mb-4">
          01 • Identity
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
          About <span className="text-[#e63950]">HONEY.250T</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="glass-card rounded-3xl p-8">
            <h3 className="font-display text-xl mb-3">The Rider Behind The Handle</h3>
            <p className="text-[#b4b2be] text-sm md:text-base">
              Every frame, reel, and road story on <strong className="text-white">@honey.250t</strong> captures real riding passion—from city streets to open highways on the Bajaj Pulsar N250.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ['Motorcycle Lifestyle', 'Daily street culture & gear'],
              ['Reels & Edits', 'Transitions & exhaust notes'],
              ['Bike Photography', 'Moody night & rolling shots'],
              ['Ride Community', 'Creators & brand collabs'],
            ].map(([title, desc]) => (
              <div key={title} className="glass-card rounded-2xl p-5">
                <h4 className="font-display text-sm text-[#ff6b7f] mb-1">{title}</h4>
                <p className="text-[#b4b2be] text-xs">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Pulsar N250 Section */}
      <section id="pulsar" className="px-[6%] py-20 max-w-6xl mx-auto gsap-reveal">
        <span className="inline-block font-tech uppercase tracking-[0.2em] text-xs font-bold text-[#ff6b7f] border border-[#ff6b7f]/35 bg-[#e63950]/10 px-4 py-1 rounded-full mb-4">
          02 • The Machine
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-8">
          My <span className="text-[#e63950]">Pulsar N250</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            ['Engine', '249 cc', 'Oil-cooled single-cylinder motor tuned for strong torque.'],
            ['Lighting', 'LED Projector', 'Aggressive DRLs & bi-functional projector headlamp.'],
            ['Control', 'Dual-Ch ABS', 'Confident braking and planted highway stability.'],
            ['Style', 'Streetfighter', 'Muscular stance with underbelly exhaust tone.'],
          ].map(([label, val, desc]) => (
            <div key={label} className="glass-card rounded-3xl p-6">
              <div className="font-tech uppercase tracking-widest text-xs text-[#ff6b7f]">{label}</div>
              <div className="font-display text-2xl my-2">{val}</div>
              <p className="text-[#b4b2be] text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Reels & 5. Live Instagram Posts */}
      <section id="reels" className="px-[6%] py-20 max-w-6xl mx-auto gsap-reveal">
        <span className="inline-block font-tech uppercase tracking-[0.2em] text-xs font-bold text-[#ff6b7f] border border-[#ff6b7f]/35 bg-[#e63950]/10 px-4 py-1 rounded-full mb-4">
          03 • Reels
        </span>
        <div className="glass-card rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl mb-2">Watch Latest <span className="text-[#e63950]">Reels</span></h2>
            <p className="text-[#b4b2be] text-sm">Vertical ride edits, exhaust clips, and transitions on @honey.250t.</p>
          </div>
          <a href={REELS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-tech font-bold uppercase tracking-wider bg-gradient-to-r from-[#e63950] to-[#9e1a2e] text-white shrink-0">
            <Play size={18} /> Watch Reels
          </a>
        </div>
      </section>

      <section id="feed" className="px-[6%] py-20 max-w-6xl mx-auto gsap-reveal">
        <span className="inline-block font-tech uppercase tracking-[0.2em] text-xs font-bold text-[#ff6b7f] border border-[#ff6b7f]/35 bg-[#e63950]/10 px-4 py-1 rounded-full mb-4">
          04 • Live Feed
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-6">
          Latest Instagram <span className="text-[#e63950]">Posts</span>
        </h2>
        <div className="glass-card rounded-3xl p-5 md:p-7">
          <iframe src={ELFSIGHT_URL} title="HONEY.250T Instagram Feed" className="w-full h-[660px] rounded-2xl border-0 bg-[#0d0d10]" loading="lazy" allowFullScreen />
        </div>
      </section>

      {/* 6. Gallery (Compact Elfsight Auto-Sync) */}
      <section id="gallery" className="px-[6%] py-20 max-w-6xl mx-auto gsap-reveal">
        <span className="inline-block font-tech uppercase tracking-[0.2em] text-xs font-bold text-[#ff6b7f] border border-[#ff6b7f]/35 bg-[#e63950]/10 px-4 py-1 rounded-full mb-4">
          05 • Visuals
        </span>
        <h2 className="font-display font-bold text-3xl md:text-5xl mb-6">
          Photography <span className="text-[#e63950]">Gallery</span>
        </h2>
        <div className="glass-card rounded-3xl p-5 md:p-7">
          <iframe src={ELFSIGHT_URL} title="HONEY.250T Gallery Grid" className="w-full h-[500px] rounded-2xl border-0 bg-[#0d0d10]" loading="lazy" allowFullScreen />
        </div>
      </section>

      {/* 7. Collaboration & Contact */}
      <section id="contact" className="px-[6%] py-24 max-w-5xl mx-auto text-center gsap-reveal">
        <div className="glass-card rounded-3xl p-10 md:p-14 border-[#ff6b7f]/30">
          <span className="inline-block font-tech uppercase tracking-[0.2em] text-xs font-bold text-[#ff6b7f] border border-[#ff6b7f]/35 bg-[#e63950]/10 px-4 py-1 rounded-full mb-4">
            06 • Connect
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
            DM FOR <span className="text-[#e63950]">COLLABORATIONS</span>
          </h2>
          <p className="text-[#b4b2be] max-w-xl mx-auto mb-8 text-sm md:text-base">
            Brands, gear labels, and moto-creators — reach out directly on Instagram DM for shoots, reels, or rides.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={DM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-tech font-bold uppercase tracking-wider bg-gradient-to-r from-[#e63950] to-[#9e1a2e] text-white">
              <MessageCircle size={18} /> DM @honey.250t
            </a>
            <a href={INSTA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-tech font-bold uppercase tracking-wider border border-white/25 bg-white/5 hover:border-[#ff6b7f]">
              <Instagram size={18} /> Open Profile
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 px-[6%] border-t border-white/10 bg-[#050507]/85">
        <div className="font-display text-lg tracking-widest mb-1">
          HONEY.<span className="text-[#e63950]">250T</span>
        </div>
        <p className="font-tech uppercase tracking-[0.25em] text-xs text-[#b4b2be] mb-2">
          RIDE. EXPLORE. CREATE.
        </p>
        <p className="text-xs text-[#7c7c89]">© 2026 HONEY.250T • Official Bajaj Pulsar N250 Page</p>
      </footer>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed right-5 bottom-6 w-11 h-11 rounded-full bg-[#140e12]/90 border border-[#ff6b7f]/40 flex items-center justify-center text-white shadow-lg hover:bg-[#e63950] transition-colors z-40"
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
