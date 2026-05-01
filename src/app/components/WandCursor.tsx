'use client';
import React, { useEffect, useRef } from 'react';

export default function WandCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const sparkleColors = ['#f0c040', '#00e5ff', '#8b0000', '#00ff88', '#ffffff'];

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    const dot = dotRef.current;
    if (!dot) return;

    let lastSparkle = 0;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dot) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }

      const now = Date.now();
      if (now - lastSparkle > 60) {
        lastSparkle = now;
        createSparkle(e.clientX, e.clientY);
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    document.body.style.cursor = 'none';

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.body.style.cursor = '';
    };
  }, []);

  const createSparkle = (x: number, y: number) => {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
    const dx = (Math.random() - 0.5) * 40;
    const dy = (Math.random() - 0.5) * 40;
    sparkle.style.cssText = `
      left: ${x}px;
      top: ${y}px;
      background: ${color};
      --dx: ${dx}px;
      --dy: ${dy}px;
      box-shadow: 0 0 6px ${color};
    `;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
  };

  return (
    <div
      ref={dotRef}
      className="wand-cursor-dot"
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    />
  );
}