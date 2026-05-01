'use client';
import React, { useState, useRef, useCallback } from 'react';

export default function SoundToggle() {
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playMagicTone = useCallback(() => {
    if (!soundOn) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
    } catch {
      // Web Audio not available
    }
  }, [soundOn]);

  // Expose playMagicTone globally for other components
  if (typeof window !== 'undefined') {
    (window as unknown as Record<string, unknown>).__playMagicTone = playMagicTone;
  }

  const toggle = () => {
    setSoundOn(prev => !prev);
  };

  return (
    <button
      onClick={toggle}
      aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
      title={soundOn ? 'Sound On' : 'Sound Off'}
      className="fixed bottom-8 left-8 z-50 w-12 h-12 flex items-center justify-center transition-all duration-300"
      style={{
        background: 'rgba(13,13,26,0.8)',
        border: `1px solid ${soundOn ? 'rgba(240,192,64,0.5)' : 'rgba(255,255,255,0.1)'}`,
        borderRadius: '50%',
        backdropFilter: 'blur(8px)',
        cursor: 'none',
        color: soundOn ? '#f0c040' : '#666',
        fontSize: '18px',
      }}
    >
      {soundOn ? '🔊' : '🔇'}
    </button>
  );
}