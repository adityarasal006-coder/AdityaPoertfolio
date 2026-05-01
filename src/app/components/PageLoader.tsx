'use client';
import React, { useEffect, useState } from 'react';

export default function PageLoader() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setHidden(true), 2800);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`loader-overlay${hidden ? ' hidden' : ''}`}
      aria-hidden="true"
      role="presentation"
    >
      {/* Spinning crest */}
      <div className="relative flex items-center justify-center">
        <div className="loader-crest" />
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ fontFamily: 'var(--font-cinzel)', fontSize: '20px', color: '#f0c040' }}
        >
          A
        </div>
      </div>

      {/* Brand name */}
      <p
        className="mt-6 text-sm tracking-[0.4em] uppercase"
        style={{ fontFamily: 'var(--font-mono)', color: 'rgba(240,192,64,0.7)' }}
      >
        Aditya Rasal
      </p>

      {/* Progress bar */}
      <div className="loader-bar-track">
        <div className="loader-bar-fill" />
      </div>

      {/* Spell text */}
      <p
        className="mt-4 text-xs tracking-widest"
        style={{ fontFamily: 'var(--font-mono)', color: 'rgba(139,0,0,0.8)' }}
      >
        Accio Portfolio...
      </p>
    </div>
  );
}