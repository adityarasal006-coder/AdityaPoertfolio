'use client';
import React, { useEffect, useRef, useState } from 'react';

const TYPED_STRINGS = [
  'Full Stack Sorcerer',
  'Creative Technologist',
  '3D World Builder',
  'Coffee Alchemist',
  'AI Ritualist',
];

const NAME_LETTERS = 'Aditya Vinod Rasal'.split('');

const FIRST_LINE = 'Aditya Vinod'.split('');
const SECOND_LINE = 'Rasal'.split('');
const FIRST_LINE_END = FIRST_LINE.length; // index 12

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const typedRef = useRef<HTMLSpanElement>(null);
  const [nameVisible, setNameVisible] = useState(false);
  const [lettersReady, setLettersReady] = useState<boolean[]>(new Array(NAME_LETTERS.length).fill(false));

  // Three.js-style particle system via Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const PARTICLE_COUNT = 2000;

    interface Particle {
      x: number; y: number; z: number;
      vx: number; vy: number; vz: number;
      color: string; size: number; opacity: number;
    }

    const colors = ['#f0c040', '#00e5ff', '#8b0000', '#00ff88', '#ffffff'];

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      z: Math.random() * 1000,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3 - 0.1,
      vz: (Math.random() - 0.5) * 0.5,
      color: colors[i % colors.length],
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.8 + 0.2,
    }));

    // Orbs
    interface Orb {
      x: number; y: number;
      radius: number; color: string;
      angle: number; speed: number;
      orbitX: number; orbitY: number;
      runeAngle: number;
    }

    const orbColors = ['#f0c040', '#00e5ff', '#8b0000', '#00ff88', '#cc44ff'];
    const orbs: Orb[] = orbColors.map((color, i) => ({
      x: W / 2, y: H / 2,
      radius: 18 + i * 4,
      color,
      angle: (i / orbColors.length) * Math.PI * 2,
      speed: 0.004 + i * 0.001,
      orbitX: W * 0.12 + i * W * 0.04,
      orbitY: H * 0.08 + i * H * 0.02,
      runeAngle: 0,
    }));

    const RUNES = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ'];

    const render = () => {
      ctx.clearRect(0, 0, W, H);

      // Deep space gradient background
      const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H));
      bg.addColorStop(0, 'rgba(20,10,30,0.95)');
      bg.addColorStop(0.5, 'rgba(10,10,20,0.98)');
      bg.addColorStop(1, 'rgba(5,5,10,1)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Volumetric fog layers
      const fogColors = ['rgba(139,0,0,0.03)', 'rgba(0,229,255,0.02)', 'rgba(240,192,64,0.025)'];
      fogColors.forEach((fogColor, fi) => {
        const fog = ctx.createRadialGradient(
          W * (0.3 + fi * 0.2), H * (0.4 + fi * 0.1),
          0,
          W * (0.3 + fi * 0.2), H * (0.4 + fi * 0.1),
          W * 0.5
        );
        fog.addColorStop(0, fogColor);
        fog.addColorStop(1, 'transparent');
        ctx.fillStyle = fog;
        ctx.fillRect(0, 0, W, H);
      });

      // Particles
      particles.forEach(p => {
        const mx = (mouseRef.current.x - W / 2) * 0.00005;
        const my = (mouseRef.current.y - H / 2) * 0.00005;
        p.x += p.vx + mx;
        p.y += p.vy + my;
        p.z += p.vz;

        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
        if (p.z < 0) p.z = 1000;
        if (p.z > 1000) p.z = 0;

        const perspective = 1 - p.z / 2000;
        const displaySize = p.size * perspective;
        const displayOpacity = p.opacity * perspective;

        ctx.save();
        ctx.globalAlpha = displayOpacity;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.3, displaySize), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Orbs
      orbs.forEach((orb, i) => {
        orb.angle += orb.speed;
        orb.runeAngle += 0.01;
        const cx = W / 2 + Math.cos(orb.angle) * (W * 0.35);
        const cy = H * 0.45 + Math.sin(orb.angle * 0.7) * (H * 0.2);

        // Orb glow
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.radius * 3);
        grad.addColorStop(0, orb.color + 'cc');
        grad.addColorStop(0.4, orb.color + '44');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, orb.radius * 3, 0, Math.PI * 2);
        ctx.fill();

        // Orb core
        ctx.save();
        ctx.shadowBlur = 20;
        ctx.shadowColor = orb.color;
        ctx.strokeStyle = orb.color;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.arc(cx, cy, orb.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Runes around orb
        ctx.save();
        ctx.font = '12px serif';
        ctx.fillStyle = orb.color;
        ctx.globalAlpha = 0.7;
        ctx.shadowBlur = 8;
        ctx.shadowColor = orb.color;
        for (let r = 0; r < 6; r++) {
          const ra = orb.runeAngle + (r / 6) * Math.PI * 2;
          const rx = cx + Math.cos(ra) * (orb.radius + 14);
          const ry = cy + Math.sin(ra) * (orb.radius + 14);
          ctx.fillText(RUNES[(i * 2 + r) % RUNES.length], rx - 5, ry + 5);
        }
        ctx.restore();
      });

      // Castle silhouette (simplified geometric representation)
      ctx.save();
      ctx.globalAlpha = 0.06;
      ctx.fillStyle = '#f0c040';
      const castleX = W / 2;
      const castleY = H * 0.85;
      // Main tower
      ctx.fillRect(castleX - 8, castleY - 120, 16, 120);
      // Battlements
      for (let b = 0; b < 5; b++) {
        ctx.fillRect(castleX - 10 + b * 5, castleY - 128, 3, 8);
      }
      // Side towers
      [-60, 60].forEach(offset => {
        ctx.fillRect(castleX + offset - 5, castleY - 80, 10, 80);
        for (let b = 0; b < 3; b++) {
          ctx.fillRect(castleX + offset - 6 + b * 5, castleY - 88, 3, 8);
        }
      });
      // Windows
      ctx.fillStyle = '#00e5ff';
      ctx.globalAlpha = 0.1;
      ctx.fillRect(castleX - 3, castleY - 100, 6, 10);
      ctx.fillRect(castleX - 3, castleY - 70, 6, 10);
      ctx.restore();

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Mouse parallax
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  // Name letter animation
  useEffect(() => {
    let timer = setTimeout(() => {
      setNameVisible(true);
      NAME_LETTERS.forEach((_, i) => {
        setTimeout(() => {
          setLettersReady(prev => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        }, i * 80);
      });
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Typed.js effect
  useEffect(() => {
    let stringIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      const el = typedRef.current;
      if (!el) return;
      const current = TYPED_STRINGS[stringIdx];

      if (isDeleting) {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          stringIdx = (stringIdx + 1) % TYPED_STRINGS.length;
          timer = setTimeout(type, 500);
        } else {
          timer = setTimeout(type, 50);
        }
      } else {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          isDeleting = true;
          timer = setTimeout(type, 2000);
        } else {
          timer = setTimeout(type, 100);
        }
      }
    };

    const startTimer = setTimeout(() => type(), 3500);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(timer);
    };
  }, []);

  const handleRipple = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      width: 20px; height: 20px;
      border-radius: 50%;
      background: rgba(240,192,64,0.4);
      left: ${e.clientX - rect.left - 10}px;
      top: ${e.clientY - rect.top - 10}px;
      animation: ripple 0.8s ease-out forwards;
      pointer-events: none;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
        style={{ zIndex: 0 }}
      />

      {/* Content */}
      <div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ paddingTop: '120px', paddingBottom: '80px' }}
      >
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full font-mono-custom text-xs tracking-widest"
          style={{
            background: 'rgba(139,0,0,0.2)',
            border: '1px solid rgba(240,192,64,0.3)',
            color: '#f0c040',
            opacity: nameVisible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.5s',
          }}
        >
          <span style={{ color: '#8b0000' }}>✦</span>
          PORTFOLIO 2026
          <span style={{ color: '#00e5ff' }}>✦</span>
        </div>

        {/* Name */}
        <h1
          className="font-cinzel font-black leading-none mb-6"
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 6rem)',
            letterSpacing: '0.05em',
            perspective: '800px',
          }}
          aria-label="Aditya Vinod Rasal"
        >
          {/* First line: Aditya Vinod */}
          <div style={{ display: 'block' }}>
            {FIRST_LINE.map((letter, i) => (
              <span
                key={i}
                className="rune-char"
                aria-hidden="true"
                style={{
                  display: letter === ' ' ? 'inline' : 'inline-block',
                  opacity: lettersReady[i] ? 1 : 0,
                  transform: lettersReady[i] ? 'translateY(0) rotateX(0deg)' : 'translateY(40px) rotateX(-90deg)',
                  filter: lettersReady[i] ? 'blur(0)' : 'blur(8px)',
                  transition: `all 0.8s cubic-bezier(0.2,0.8,0.2,1) ${i * 50}ms`,
                  background: letter !== ' ' ? 'linear-gradient(135deg, #f0c040 0%, #ffffff 50%, #f0c040 100%)' : undefined,
                  WebkitBackgroundClip: letter !== ' ' ? 'text' : undefined,
                  WebkitTextFillColor: letter !== ' ' ? 'transparent' : undefined,
                  backgroundClip: letter !== ' ' ? 'text' : undefined,
                  textShadow: letter !== ' ' ? 'none' : undefined,
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
          </div>
          {/* Second line: Rasal */}
          <div style={{ display: 'block' }}>
            {SECOND_LINE.map((letter, i) => {
              const globalIdx = FIRST_LINE_END + i;
              return (
                <span
                  key={globalIdx}
                  className="rune-char"
                  aria-hidden="true"
                  style={{
                    display: 'inline-block',
                    opacity: lettersReady[globalIdx] ? 1 : 0,
                    transform: lettersReady[globalIdx] ? 'translateY(0) rotateX(0deg)' : 'translateY(40px) rotateX(-90deg)',
                    filter: lettersReady[globalIdx] ? 'blur(0)' : 'blur(8px)',
                    transition: `all 0.8s cubic-bezier(0.2,0.8,0.2,1) ${globalIdx * 50}ms`,
                    background: 'linear-gradient(135deg, #f0c040 0%, #ffffff 50%, #f0c040 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    textShadow: 'none',
                  }}
                >
                  {letter}
                </span>
              );
            })}
          </div>
        </h1>

        {/* Typed subtitle */}
        <div
          className="font-mono-custom text-lg md:text-2xl mb-10 h-8 flex items-center justify-center gap-2"
          style={{
            opacity: nameVisible ? 1 : 0,
            transition: 'opacity 0.8s ease 1s',
          }}
        >
          <span style={{ color: '#8b0000' }}>{'>'}</span>
          <span ref={typedRef} style={{ color: '#00e5ff' }} aria-live="polite" />
          <span
            style={{
              color: '#f0c040',
              animation: 'pulse-glow 1s step-end infinite',
              display: 'inline-block',
              width: '2px',
              height: '1.2em',
              background: '#f0c040',
              verticalAlign: 'text-bottom',
            }}
          />
        </div>

        {/* Bio line */}
        <p
          className="font-crimson text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
          style={{
            color: 'rgba(232,224,208,0.7)',
            opacity: nameVisible ? 1 : 0,
            transition: 'opacity 0.8s ease 1.3s',
          }}
        >
          CS student at Savitribai Phule Pune University — blending{' '}
          <span style={{ color: '#f0c040' }}>dark magic</span> with{' '}
          <span style={{ color: '#00e5ff' }}>clean code</span> to craft immersive digital realms.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          style={{
            opacity: nameVisible ? 1 : 0,
            transition: 'opacity 0.8s ease 1.6s',
          }}
        >
          <a
            href="#projects"
            className="crimson-btn relative overflow-hidden rounded-lg"
            onClick={handleRipple}
            aria-label="View my projects"
            style={{ cursor: 'none' }}
          >
            <span>⚡ Explore My Realms</span>
          </a>
          <a
            href="#contact"
            className="cyan-btn relative overflow-hidden rounded-lg"
            onClick={handleRipple}
            aria-label="Contact me"
            style={{ cursor: 'none' }}
          >
            <span>🦉 Dispatch an Owl</span>
          </a>
        </div>

        {/* Floating hire badge */}
        <div
          className="absolute right-4 md:right-12 top-16 md:top-20 hidden sm:flex flex-col items-center justify-center w-24 h-24 rounded-full text-center"
          style={{
            background: 'linear-gradient(135deg, #f0c040, #c8960a)',
            border: '2px solid rgba(255,255,255,0.2)',
            animation: 'float-orb 4s ease-in-out infinite, rune-rotate 8s linear infinite',
            boxShadow: '0 0 30px rgba(240,192,64,0.4)',
            cursor: 'none',
          }}
          aria-label="Available for hire"
        >
          <span className="font-cinzel text-xs font-bold text-center leading-tight" style={{ color: '#0a0a0f', fontSize: '9px' }}>
            AVAILABLE<br />FOR<br />HIRE
          </span>
        </div>
      </div>

      {/* Scroll indicator wand */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
        style={{
          opacity: nameVisible ? 1 : 0,
          transition: 'opacity 0.8s ease 2s',
        }}
      >
        <span className="font-mono-custom text-xs tracking-widest" style={{ color: 'rgba(240,192,64,0.5)' }}>
          SCROLL
        </span>
        <div
          className="w-px h-12"
          style={{
            background: 'linear-gradient(180deg, #f0c040, transparent)',
            animation: 'float-orb 2s ease-in-out infinite',
          }}
        />
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: '#f0c040', boxShadow: '0 0 8px #f0c040' }}
        />
      </div>
    </section>
  );
}