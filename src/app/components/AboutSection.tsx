'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '../../components/ui/AppImage';

interface Counter {
  label: string;
  value: number;
  suffix: string;
  color: string;
}

const COUNTERS: Counter[] = [
{ label: 'Projects Built', value: 14, suffix: '+', color: '#f0c040' },
{ label: 'Years Coding', value: 2, suffix: '+', color: '#00e5ff' },
{ label: 'Certifications', value: 10, suffix: '+', color: '#00ff88' }];


export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState([0, 0, 0]);
  const [animated, setAnimated] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (!animated) {
              setAnimated(true);
              COUNTERS.forEach((counter, i) => {
                const duration = 2000;
                const steps = 60;
                const increment = counter.value / steps;
                let current = 0;
                const timer = setInterval(() => {
                  current += increment;
                  if (current >= counter.value) {
                    current = counter.value;
                    clearInterval(timer);
                  }
                  setCounts((prev) => {
                    const next = [...prev];
                    next[i] = Math.floor(current);
                    return next;
                  });
                }, duration / steps);
              });
            }
          }
        });
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [animated]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      aria-label="About Aditya Rasal">

      {/* Background rune decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, rgba(139,0,0,0.08) 0%, transparent 70%)'
        }} />


      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div
          className="text-center mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease'
          }}>

          <p className="font-mono-custom text-xs tracking-[0.4em] uppercase mb-4" style={{ color: '#8b0000' }}>
            ✦ THE SORCERER ✦
          </p>
          <h2 className="section-heading">About Me</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Hexagonal photo */}
          <div
            className="flex justify-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'all 1s ease 0.2s'
            }}>

            <div className="relative w-72 h-72 md:w-80 md:h-80">
              {/* Rotating rune border */}
              <div
                className="absolute inset-0 hex-clip"
                style={{
                  background: 'linear-gradient(135deg, #f0c040, #8b0000, #00e5ff, #00ff88)',
                  animation: 'rune-rotate 8s linear infinite',
                  padding: '3px'
                }}
                aria-hidden="true" />

              {/* Photo container */}
              <div
                className="absolute inset-[4px] hex-clip overflow-hidden"
                style={{ background: '#0d0d1a' }}>

                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_127e9981c-1763294845290.png"
                  alt="Aditya Vinod Rasal — CS student and creative technologist, portrait in dark studio lighting"
                  fill
                  className="object-cover"
                  priority />

              </div>
              {/* Glow rings */}
              {[1, 2, 3].map((ring) =>
              <div
                key={ring}
                className="absolute hex-clip"
                style={{
                  inset: `${-ring * 8}px`,
                  border: `1px solid rgba(240,192,64,${0.3 - ring * 0.08})`,
                  animation: `rune-rotate ${10 + ring * 3}s linear infinite ${ring % 2 === 0 ? 'reverse' : ''}`
                }}
                aria-hidden="true" />

              )}
            </div>
          </div>

          {/* Right — Bio */}
          <div
            className="space-y-8"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(40px)',
              transition: 'all 1s ease 0.4s'
            }}>

            {/* Location badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono-custom text-xs tracking-widest"
              style={{
                background: 'rgba(0,229,255,0.1)',
                border: '1px solid rgba(0,229,255,0.2)',
                color: '#00e5ff'
              }}>

              📍 Pune, Maharashtra, India
            </div>

            <div className="space-y-4">
              <h3
                className="font-cinzel font-bold text-2xl md:text-3xl"
                style={{
                  background: 'linear-gradient(135deg, #f0c040, #ffffff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>

                The Sorcerer's Chronicle
              </h3>
              <p className="font-crimson text-lg leading-relaxed" style={{ color: 'rgba(232,224,208,0.8)' }}>
                I'm a <span style={{ color: '#f0c040' }}>Computer Science student</span> at Savitribai Phule Pune University
                (2023–2027), walking the razor's edge between{' '}
                <span style={{ color: '#00e5ff' }}>cold machine logic</span> and{' '}
                <span style={{ color: '#00ff88' }}>warm creative fire</span>.
              </p>
              <p className="font-crimson text-lg leading-relaxed" style={{ color: 'rgba(232,224,208,0.7)' }}>
                When I'm not summoning digital realms with Three.js and WebGL, you'll find me crafting{' '}
                <span style={{ color: '#8b0000' }}>poetry in Hindi and Marathi</span>, playing guitar by lamplight,
                or conducting sacred coffee rituals that would make a barista weep with reverence.
              </p>
              <p className="font-crimson text-lg leading-relaxed" style={{ color: 'rgba(232,224,208,0.7)' }}>
                An avid reader who treats every book like a spellbook — absorbing knowledge to forge
                something the world hasn't seen yet.
              </p>
            </div>

            {/* Counters */}
            <div className="grid grid-cols-3 gap-6 pt-6" style={{ borderTop: '1px solid rgba(240,192,64,0.15)' }}>
              {COUNTERS.map((counter, i) =>
              <div key={counter.label} className="text-center">
                  <div
                  className="font-cinzel font-black text-3xl md:text-4xl"
                  style={{ color: counter.color, textShadow: `0 0 20px ${counter.color}` }}>

                    {counts[i]}{counter.suffix}
                  </div>
                  <div className="font-mono-custom text-xs tracking-widest mt-1" style={{ color: 'rgba(232,224,208,0.5)' }}>
                    {counter.label}
                  </div>
                </div>
              )}
            </div>

            {/* Interests tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {['☕ Coffee', '🎸 Guitar', '📖 Poetry', '🎮 Game Dev', '🤖 AI', '🌌 3D Art'].map((tag) =>
              <span
                key={tag}
                className="px-3 py-1 rounded-full font-mono-custom text-xs tracking-wide"
                style={{
                  background: 'rgba(240,192,64,0.08)',
                  border: '1px solid rgba(240,192,64,0.2)',
                  color: 'rgba(240,192,64,0.8)'
                }}>

                  {tag}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}