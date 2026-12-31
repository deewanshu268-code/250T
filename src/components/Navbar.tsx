import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'N250', href: '#pulsar' },
  { label: 'Reels', href: '#reels' },
  { label: 'Posts', href: '#feed' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-[76px] px-[5%] flex items-center justify-between bg-[#0c0a0e]/60 backdrop-blur-xl border-b border-[#ff788a]/15">
      <a href="#hero" className="flex flex-col leading-tight">
        <span className="font-display font-black tracking-widest text-lg md:text-xl bg-gradient-to-r from-white to-[#e63950] bg-clip-text text-transparent">
          HONEY.250T
        </span>
        <span className="font-tech text-[11px] tracking-[0.22em] text-[#b4b2be] uppercase">
          Pulsar N250 • Official
        </span>
      </a>

      <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-tech uppercase tracking-wider text-sm font-semibold text-[#b4b2be] hover:text-white transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <a
          href="https://www.instagram.com/honey.250t/"
          target="_blank"
          rel="noopener noreferrer"
          title="Visit @honey.250t"
          className="dp-3d-stage w-[52px] h-[52px] flex items-center justify-center shrink-0"
        >
          <div className="dp-3d-spinner relative w-[48px] h-[48px]">
            <div className="dp-face absolute inset-0 rounded-full overflow-hidden border border-[#ff5f73]/80 shadow-[0_0_20px_rgba(230,57,80,0.4)]">
              <img src="./dp.png" alt="HONEY.250T DP" className="w-full h-full object-cover" />
            </div>
            <div className="dp-face back absolute inset-0 rounded-full overflow-hidden border border-[#ff5f73]/80 shadow-[0_0_20px_rgba(230,57,80,0.4)]">
              <img src="./dp.png" alt="HONEY.250T Emblem" className="w-full h-full object-cover" />
            </div>
          </div>
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg border border-white/15 text-white"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden fixed top-[76px] left-0 right-0 bg-[#08060a]/95 backdrop-blur-xl border-b border-[#ff6478]/30 px-[6%] py-5 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-tech uppercase tracking-widest text-base text-white/90 py-2 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
