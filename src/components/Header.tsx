'use client';
import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';


const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('ar-theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light-theme', savedTheme === 'light');
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('ar-theme', next);
    document.documentElement.classList.toggle('light-theme', next === 'light');
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className="fixed top-0 w-full z-[100] transition-all duration-500"
        style={{
          padding: scrolled ? '0.5rem 1.5rem' : '1rem 1.5rem',
        }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div
          className="max-w-7xl mx-auto flex items-center justify-between glass-panel rounded-2xl px-6 py-3"
          style={{
            boxShadow: scrolled ? '0 8px 32px rgba(240,192,64,0.1)' : 'none',
            transition: 'box-shadow 0.5s ease',
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Aditya Rasal home">
            <div
              className="w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-500 group-hover:rotate-12"
              style={{
                background: 'linear-gradient(135deg, #8b0000, #5a0000)',
                border: '1px solid rgba(240,192,64,0.4)',
                boxShadow: '0 0 16px rgba(240,192,64,0.2)',
              }}
            >
              <span
                className="font-cinzel font-bold text-sm"
                style={{ color: '#f0c040' }}
              >
                A.R
              </span>
            </div>
            <span
              className="font-cinzel font-bold text-sm tracking-widest hidden sm:block"
              style={{ color: '#f0c040' }}
            >
              Aditya Rasal
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono-custom text-xs tracking-widest uppercase transition-all duration-300 hover:text-gold relative group"
                style={{ color: 'rgba(232,224,208,0.7)', cursor: 'none' }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ background: '#f0c040' }}
                />
              </a>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Lumos Maxima (light) theme' : 'Switch to Dark Arts (dark) theme'}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono-custom tracking-widest transition-all duration-300"
              style={{
                background: 'rgba(240,192,64,0.1)',
                border: '1px solid rgba(240,192,64,0.2)',
                color: '#f0c040',
                cursor: 'none',
              }}
            >
              {theme === 'dark' ? '☀ Lumos' : '🌑 Nox'}
            </button>

            {/* Hire CTA */}
            <a
              href="#contact"
              className="hidden md:flex crimson-btn items-center gap-2 text-xs rounded-lg"
              style={{ padding: '0.5rem 1.25rem', cursor: 'none' }}
            >
              <span>Hire Me</span>
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              style={{ cursor: 'none' }}
            >
              <span
                className="block w-6 h-0.5 transition-all duration-300"
                style={{
                  background: '#f0c040',
                  transform: menuOpen ? 'rotate(45deg) translate(3px, 3px)' : 'none',
                }}
              />
              <span
                className="block w-6 h-0.5 transition-all duration-300"
                style={{
                  background: '#f0c040',
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                className="block w-6 h-0.5 transition-all duration-300"
                style={{
                  background: '#f0c040',
                  transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : 'none',
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className="fixed inset-0 z-[99] lg:hidden transition-all duration-500"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          background: 'rgba(10,10,15,0.97)',
          backdropFilter: 'blur(20px)',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="font-cinzel text-2xl font-bold tracking-widest transition-all duration-300 hover:text-gold"
              style={{
                color: 'rgba(232,224,208,0.8)',
                transitionDelay: `${i * 60}ms`,
                cursor: 'none',
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleTheme}
            className="mt-4 px-6 py-3 font-mono-custom text-sm tracking-widest rounded-lg"
            style={{
              background: 'rgba(240,192,64,0.1)',
              border: '1px solid rgba(240,192,64,0.3)',
              color: '#f0c040',
              cursor: 'none',
            }}
          >
            {theme === 'dark' ? '☀ Lumos Maxima' : '🌑 Dark Arts'}
          </button>
        </div>
      </div>
    </>
  );
}