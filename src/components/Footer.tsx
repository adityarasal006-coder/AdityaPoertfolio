'use client';
import React, { useRef, useState, useCallback } from 'react';
import Link from 'next/link';


const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/adityarasal006-coder',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/adityarasal',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: 'https://twitter.com/adityarasal',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function FooterSection() {
  const logoRef = useRef<HTMLDivElement>(null);
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [patronusActive, setPatronusActive] = useState(false);

  const triggerPatronus = useCallback(() => {
    if (patronusActive) return;
    setPatronusActive(true);

    // Create silvery stag particles charging across screen
    const stagColors = ['rgba(200,220,255,0.9)', 'rgba(180,200,240,0.7)', 'rgba(220,235,255,0.8)'];
    for (let i = 0; i < 40; i++) {
      setTimeout(() => {
        const particle = document.createElement('div');
        const size = Math.random() * 12 + 4;
        const y = Math.random() * window.innerHeight;
        particle.style.cssText = `
          position: fixed;
          left: -20px;
          top: ${y}px;
          width: ${size}px;
          height: ${size}px;
          border-radius: 50%;
          background: ${stagColors[Math.floor(Math.random() * stagColors.length)]};
          box-shadow: 0 0 ${size * 2}px rgba(200,220,255,0.8);
          pointer-events: none;
          z-index: 99990;
          animation: patronus-fly ${2 + Math.random()}s ease-out forwards;
        `;
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 3200);
      }, i * 50);
    }

    // Show spell text
    const spell = document.createElement('div');
    spell.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-family: var(--font-cinzel), serif;
      font-size: clamp(2rem, 6vw, 5rem);
      font-weight: 900;
      color: rgba(200,220,255,0.95);
      text-shadow: 0 0 30px rgba(200,220,255,0.8), 0 0 60px rgba(180,200,255,0.5);
      pointer-events: none;
      z-index: 99991;
      letter-spacing: 0.15em;
      animation: crack-open 3s ease forwards;
    `;
    spell.textContent = 'EXPECTO PATRONUM';
    document.body.appendChild(spell);
    setTimeout(() => spell.remove(), 3000);

    setTimeout(() => setPatronusActive(false), 4000);
  }, [patronusActive]);

  const handleLogoClick = useCallback(() => {
    clickCountRef.current += 1;
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);

    if (clickCountRef.current >= 7) {
      clickCountRef.current = 0;
      triggerPatronus();
    } else {
      clickTimerRef.current = setTimeout(() => {
        clickCountRef.current = 0;
      }, 2000);
    }
  }, [triggerPatronus]);

  return (
    <footer
      className="relative py-16 px-6"
      style={{ borderTop: '1px solid rgba(240,192,64,0.12)' }}
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Hidden Marauder's Map source comment */}
      {/* I solemnly swear that I am up to no good — Aditya Vinod Rasal */}

      <div className="max-w-7xl mx-auto">
        {/* Arc Browser Split pattern */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          {/* Logo + tagline */}
          <div className="flex flex-col gap-3">
            <div
              ref={logoRef}
              onClick={handleLogoClick}
              className="flex items-center gap-3 cursor-pointer select-none"
              style={{ cursor: 'none' }}
              role="button"
              tabIndex={0}
              aria-label="Logo — click 7 times for a surprise"
              onKeyDown={e => e.key === 'Enter' && handleLogoClick()}
              title={patronusActive ? 'Expecto Patronum!' : 'Click 7 times...'}
            >
              <div
                className="w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #8b0000, #5a0000)',
                  border: '1px solid rgba(240,192,64,0.3)',
                  boxShadow: patronusActive ? '0 0 30px rgba(200,220,255,0.6)' : '0 0 12px rgba(240,192,64,0.15)',
                }}
              >
                <span
                  className="font-cinzel font-bold text-sm"
                  style={{ color: patronusActive ? 'rgba(200,220,255,0.95)' : '#f0c040' }}
                >
                  A.R
                </span>
              </div>
              <span
                className="font-cinzel font-bold text-sm tracking-widest"
                style={{ color: patronusActive ? 'rgba(200,220,255,0.9)' : 'rgba(240,192,64,0.8)' }}
              >
                Aditya Rasal
              </span>
            </div>
            <p
              className="font-crimson text-base italic max-w-xs"
              style={{ color: 'rgba(232,224,208,0.4)' }}
            >
              Forging digital realms where code meets magic.
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <div className="flex flex-wrap gap-6 md:gap-8">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono-custom text-sm tracking-widest uppercase transition-all duration-300"
                  style={{ color: 'rgba(232,224,208,0.45)', cursor: 'none' }}
                  onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#f0c040'}
                  onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(232,224,208,0.45)'}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3" role="list" aria-label="Social media links">
            {SOCIAL_LINKS.map(social => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(240,192,64,0.12)',
                  color: 'rgba(232,224,208,0.4)',
                  cursor: 'none',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#f0c040';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(240,192,64,0.4)';
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 16px rgba(240,192,64,0.15)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(232,224,208,0.4)';
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(240,192,64,0.12)';
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
                }}
                aria-label={`Visit ${social.label} profile`}
                role="listitem"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(240,192,64,0.08)' }}
        >
          <p
            className="font-mono-custom text-xs tracking-widest"
            style={{ color: 'rgba(232,224,208,0.3)' }}
          >
            © 2026 Aditya Vinod Rasal · Crafted with Dark Magic & Clean Code
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms'].map(item => (
              <Link
                key={item}
                href="/"
                className="font-mono-custom text-xs tracking-widest uppercase transition-colors duration-300"
                style={{ color: 'rgba(232,224,208,0.3)', cursor: 'none' }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(240,192,64,0.6)'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(232,224,208,0.3)'}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}