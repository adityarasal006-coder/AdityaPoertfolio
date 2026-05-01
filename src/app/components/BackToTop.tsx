'use client';
import React, { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      onClick={scrollTop}
      aria-label="Back to top"
      className="fixed bottom-8 right-8 z-50 w-12 h-12 flex items-center justify-center transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transform: visible ? 'translateY(0) rotate(0deg)' : 'translateY(20px) rotate(-30deg)',
        background: 'linear-gradient(135deg, #8b0000, #5a0000)',
        border: '1px solid rgba(240,192,64,0.5)',
        borderRadius: '50%',
        boxShadow: '0 4px 20px rgba(240,192,64,0.3)',
        cursor: 'none',
      }}
    >
      <span style={{ color: '#f0c040', fontSize: '20px' }}>⬆</span>
    </button>
  );
}