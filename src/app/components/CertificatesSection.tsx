'use client';
import React, { useState, useRef, useEffect } from 'react';

interface Certificate {
  id: number;
  name: string;
  issuer: string;
  date: string;
  color: string;
  runeWord: string;
  verifyUrl: string;
}

const CERTIFICATES: Certificate[] = [
  { id: 1, name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '2024', color: '#f0c040', runeWord: 'NIMBVS', verifyUrl: '#' },
  { id: 2, name: 'Google Cloud Essentials', issuer: 'Google Cloud', date: '2024', color: '#00e5ff', runeWord: 'AETHER', verifyUrl: '#' },
  { id: 3, name: 'JavaScript Algorithms', issuer: 'freeCodeCamp', date: '2023', color: '#00ff88', runeWord: 'CODEX', verifyUrl: '#' },
  { id: 4, name: 'Responsive Web Design', issuer: 'freeCodeCamp', date: '2023', color: '#8b0000', runeWord: 'FORMA', verifyUrl: '#' },
  { id: 5, name: 'Python Programming', issuer: 'Coursera / Google', date: '2023', color: '#cc44ff', runeWord: 'PYTHVS', verifyUrl: '#' },
  { id: 6, name: 'Blender 3D Fundamentals', issuer: 'Udemy', date: '2023', color: '#f0c040', runeWord: 'SCULPT', verifyUrl: '#' },
  { id: 7, name: 'Unreal Engine 5 Basics', issuer: 'Epic Games', date: '2024', color: '#00e5ff', runeWord: 'REALM', verifyUrl: '#' },
  { id: 8, name: 'Three.js Journey', issuer: 'Three.js Journey', date: '2024', color: '#00ff88', runeWord: 'TRIVM', verifyUrl: '#' },
  { id: 9, name: 'Git & GitHub Mastery', issuer: 'Udemy', date: '2023', color: '#8b0000', runeWord: 'VERSIO', verifyUrl: '#' },
  { id: 10, name: 'UI/UX Design Principles', issuer: 'Google / Coursera', date: '2024', color: '#cc44ff', runeWord: 'DESIGN', verifyUrl: '#' },
];

const SPELL = 'REVELIO';

export default function CertificatesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [spellInput, setSpellInput] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [cracking, setCracking] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setVisible(true)),
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const handleSpellInput = (val: string) => {
    const upper = val.toUpperCase().slice(0, SPELL.length);
    setSpellInput(upper);

    if (upper === SPELL) {
      setCracking(true);
      setTimeout(() => {
        setRevealed(true);
        setCracking(false);
        setTimeout(() => setCardsVisible(true), 300);
      }, 1200);
    }
  };

  const toggleFlip = (id: number) => {
    setFlipped(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const litCount = SPELL.split('').filter((ch, i) => spellInput[i] === ch).length;

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      aria-label="Certificates and credentials"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse at center, rgba(139,0,0,0.06) 0%, transparent 60%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease',
          }}
        >
          <p className="font-mono-custom text-xs tracking-[0.4em] uppercase mb-4" style={{ color: '#8b0000' }}>
            ✦ THE CHAMBER ✦
          </p>
          <h2 className="section-heading">Certificate Chamber</h2>
          <p className="font-crimson text-lg mt-4 italic" style={{ color: 'rgba(232,224,208,0.6)' }}>
            Cast the revealing spell to unlock the Chamber of Credentials
          </p>
        </div>

        {/* Spell input */}
        {!revealed && (
          <div
            className="flex flex-col items-center gap-8 mb-16"
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.8s ease 0.3s',
            }}
          >
            {/* Rune stones display */}
            <div className="flex gap-3" aria-label={`Spell: ${SPELL}`} role="group">
              {SPELL.split('').map((ch, i) => {
                const isLit = spellInput[i] === ch;
                return (
                  <div
                    key={i}
                    className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-lg transition-all duration-500"
                    style={{
                      background: isLit ? `rgba(240,192,64,0.2)` : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${isLit ? '#f0c040' : 'rgba(255,255,255,0.1)'}`,
                      boxShadow: isLit ? '0 0 20px rgba(240,192,64,0.4)' : 'none',
                    }}
                    aria-label={`Rune ${i + 1}: ${isLit ? 'lit' : 'unlit'}`}
                  >
                    <span
                      className="font-cinzel font-bold text-base md:text-xl"
                      style={{
                        color: isLit ? '#f0c040' : 'rgba(232,224,208,0.2)',
                        textShadow: isLit ? '0 0 12px #f0c040' : 'none',
                      }}
                    >
                      {ch}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Progress */}
            <p className="font-mono-custom text-xs tracking-widest" style={{ color: 'rgba(240,192,64,0.5)' }}>
              {litCount}/{SPELL.length} runes illuminated
            </p>

            {/* Input */}
            <div className="relative w-full max-w-sm">
              <input
                type="text"
                value={spellInput}
                onChange={e => handleSpellInput(e.target.value)}
                placeholder="Type the spell..."
                maxLength={SPELL.length}
                className="w-full px-6 py-4 text-center font-mono-custom text-lg tracking-[0.4em] uppercase rounded-xl outline-none transition-all duration-300"
                style={{
                  background: 'rgba(13,13,26,0.8)',
                  border: `1px solid ${litCount > 0 ? 'rgba(240,192,64,0.4)' : 'rgba(255,255,255,0.1)'}`,
                  color: '#f0c040',
                  boxShadow: litCount > 0 ? `0 0 20px rgba(240,192,64,${litCount / SPELL.length * 0.3})` : 'none',
                  cursor: 'none',
                }}
                aria-label="Type REVELIO to unlock certificates"
                autoComplete="off"
                autoCorrect="off"
              />
              <div
                className="absolute -bottom-6 left-0 right-0 text-center font-mono-custom text-xs"
                style={{ color: 'rgba(240,192,64,0.4)' }}
              >
                Hint: The Revealing Spell
              </div>
            </div>
          </div>
        )}

        {/* Crack effect */}
        {cracking && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            aria-hidden="true"
            style={{ animation: 'crack-open 1.2s ease forwards' }}
          >
            <div
              style={{
                width: '100vw',
                height: '100vh',
                background: 'radial-gradient(ellipse at center, rgba(240,192,64,0.3) 0%, transparent 60%)',
              }}
            />
            <div
              className="absolute font-cinzel font-black text-6xl tracking-widest"
              style={{
                color: '#f0c040',
                textShadow: '0 0 40px #f0c040, 0 0 80px #f0c040',
                animation: 'crack-open 1.2s ease forwards',
              }}
            >
              REVELIO!
            </div>
          </div>
        )}

        {/* Certificate cards */}
        {revealed && (
          <div>
            <p
              className="text-center font-mono-custom text-xs tracking-widest mb-12"
              style={{ color: '#00ff88' }}
              aria-live="polite"
            >
              ✦ The Chamber is open — {CERTIFICATES.length} credentials revealed ✦
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {CERTIFICATES.map((cert, i) => (
                /* BENTO AUDIT: 10 cards, 4-col xl, rows: 
                   R1: [C1][C2][C3][C4]
                   R2: [C5][C6][C7][C8]
                   R3: [C9 cs-2][C10 cs-2]
                   Placed 10/10 ✓ */
                <div
                  key={cert.id}
                  className={`cert-card h-52 ${i >= 8 ? 'xl:col-span-2' : ''}`}
                  onClick={() => toggleFlip(cert.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${cert.name} certificate — click to flip`}
                  onKeyDown={e => e.key === 'Enter' && toggleFlip(cert.id)}
                  style={{
                    opacity: cardsVisible ? 1 : 0,
                    transform: cardsVisible ? 'translateY(0) rotate(0deg) scale(1)' : `translateY(100px) rotate(${(i % 3 - 1) * 15}deg) scale(0.5)`,
                    transition: `all 0.8s cubic-bezier(0.2,0.8,0.2,1) ${i * 80}ms`,
                    cursor: 'none',
                  }}
                >
                  <div className={`cert-card-inner h-full ${flipped[cert.id] ? 'flipped' : ''}`}
                    style={{ transform: flipped[cert.id] ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                  >
                    {/* Front */}
                    <div
                      className="cert-card-front h-full p-6 flex flex-col justify-between"
                      style={{
                        background: 'linear-gradient(135deg, #0d0d1a, #12121f)',
                        border: `1px solid ${cert.color}33`,
                        boxShadow: `0 4px 24px ${cert.color}15`,
                      }}
                    >
                      <div>
                        <div
                          className="font-cinzel text-2xl font-bold mb-1"
                          style={{ color: cert.color, textShadow: `0 0 12px ${cert.color}80` }}
                        >
                          {cert.runeWord}
                        </div>
                        <div
                          className="w-8 h-px mb-4"
                          style={{ background: cert.color }}
                        />
                        <h3 className="font-cinzel font-bold text-sm leading-tight" style={{ color: 'rgba(232,224,208,0.9)' }}>
                          {cert.name}
                        </h3>
                      </div>
                      <div>
                        <p className="font-mono-custom text-xs tracking-wide" style={{ color: 'rgba(232,224,208,0.4)' }}>
                          {cert.issuer}
                        </p>
                        <p className="font-mono-custom text-xs mt-1" style={{ color: cert.color }}>
                          {cert.date}
                        </p>
                        <p className="font-mono-custom text-xs mt-3" style={{ color: 'rgba(232,224,208,0.3)' }}>
                          ↻ Click to verify
                        </p>
                      </div>
                    </div>

                    {/* Back */}
                    <div
                      className="cert-card-back h-full p-6 flex flex-col items-center justify-center gap-4"
                      style={{
                        background: `linear-gradient(135deg, ${cert.color}15, #0d0d1a)`,
                        border: `1px solid ${cert.color}55`,
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                        style={{
                          background: `${cert.color}22`,
                          border: `2px solid ${cert.color}`,
                          boxShadow: `0 0 20px ${cert.color}40`,
                        }}
                      >
                        🏆
                      </div>
                      <h4 className="font-cinzel font-bold text-sm text-center" style={{ color: cert.color }}>
                        {cert.name}
                      </h4>
                      <p className="font-mono-custom text-xs text-center" style={{ color: 'rgba(232,224,208,0.5)' }}>
                        {cert.issuer} · {cert.date}
                      </p>
                      <a
                        href={cert.verifyUrl}
                        className="px-4 py-2 rounded-lg font-mono-custom text-xs tracking-widest uppercase transition-all duration-300"
                        style={{
                          background: `${cert.color}22`,
                          border: `1px solid ${cert.color}`,
                          color: cert.color,
                          cursor: 'none',
                        }}
                        onClick={e => e.stopPropagation()}
                        aria-label={`Verify ${cert.name} credential`}
                      >
                        Verify Credential
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}