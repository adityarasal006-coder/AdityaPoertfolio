'use client';
import React, { useEffect, useRef, useState } from 'react';

const GITHUB_USER = 'adityarasal006-coder';
const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

const stats = [
  { label: 'Total Commits', value: '340+', icon: '⚡', color: '#f0c040' },
  { label: 'Repositories', value: '18', icon: '📦', color: '#00e5ff' },
  { label: 'Pull Requests', value: '24', icon: '🔀', color: '#00ff88' },
  { label: 'Issues Closed', value: '12', icon: '✅', color: '#8b0000' },
];

const languages = [
  { name: 'HTML', percent: 38, color: '#e34c26' },
  { name: 'CSS', percent: 24, color: '#563d7c' },
  { name: 'JavaScript', percent: 18, color: '#f1e05a' },
  { name: 'C++', percent: 10, color: '#f34b7d' },
  { name: 'Java', percent: 6, color: '#b07219' },
  { name: 'Other', percent: 4, color: '#555577' },
];

const contributions = [
  { month: 'Nov', count: 12 },
  { month: 'Dec', count: 28 },
  { month: 'Jan', count: 19 },
  { month: 'Feb', count: 34 },
  { month: 'Mar', count: 41 },
  { month: 'Apr', count: 55 },
  { month: 'May', count: 38 },
  { month: 'Jun', count: 47 },
  { month: 'Jul', count: 62 },
  { month: 'Aug', count: 53 },
  { month: 'Sep', count: 70 },
  { month: 'Oct', count: 85 },
];

export default function GitHubStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            setVisible(true);
            setTimeout(() => setAnimated(true), 400);
          }
        }),
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const maxCount = Math.max(...contributions.map(c => c.count));

  return (
    <section
      id="github"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      aria-label="GitHub statistics"
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-0 left-0 w-80 h-80 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, rgba(240,192,64,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-5xl mx-auto">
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
            ✦ THE CODEX ✦
          </p>
          <h2 className="section-heading">GitHub Sanctum</h2>
          <p className="font-crimson text-lg mt-4 italic" style={{ color: 'rgba(232,224,208,0.6)' }}>
            Live incantation metrics from the repository of spells
          </p>
        </div>

        {/* Stat Cards */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease 0.2s',
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-panel rounded-2xl p-5 text-center relative overflow-hidden group"
              style={{
                border: `1px solid ${stat.color}25`,
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 32px ${stat.color}20`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${stat.color}08, transparent 70%)` }}
              />
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div
                className="font-mono-custom text-2xl font-bold mb-1"
                style={{
                  color: stat.color,
                  textShadow: `0 0 12px ${stat.color}60`,
                  opacity: animated ? 1 : 0,
                  transition: `opacity 0.6s ease ${0.1 * i}s`,
                }}
              >
                {stat.value}
              </div>
              <div className="font-crimson text-sm" style={{ color: 'rgba(232,224,208,0.6)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Contribution Graph + Languages */}
        <div
          className="grid md:grid-cols-2 gap-6 mb-6"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease 0.4s',
          }}
        >
          {/* Contribution Bar Chart */}
          <div
            className="glass-panel rounded-2xl p-6 relative overflow-hidden"
            style={{ border: '1px solid rgba(240,192,64,0.15)' }}
          >
            <h3 className="font-mono-custom text-xs tracking-widest uppercase mb-6" style={{ color: '#f0c040' }}>
              ⚡ Contribution Activity
            </h3>
            <div className="flex items-end gap-1.5 h-32">
              {contributions.map((c, i) => {
                const heightPct = (c.count / maxCount) * 100;
                return (
                  <div key={c.month} className="flex-1 flex flex-col items-center gap-1 group/bar">
                    <div
                      className="w-full rounded-t-sm relative overflow-hidden"
                      style={{
                        height: animated ? `${heightPct}%` : '0%',
                        background: 'linear-gradient(to top, #f0c040, #00e5ff)',
                        transition: `height 0.8s cubic-bezier(0.34,1.56,0.64,1) ${0.05 * i}s`,
                        minHeight: '4px',
                        boxShadow: '0 0 6px rgba(240,192,64,0.4)',
                      }}
                    />
                    <span
                      className="font-mono-custom text-center"
                      style={{ color: 'rgba(232,224,208,0.4)', fontSize: '9px' }}
                    >
                      {c.month}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="font-mono-custom text-xs mt-4 text-right" style={{ color: 'rgba(232,224,208,0.35)' }}>
              Last 12 months
            </p>
          </div>

          {/* Top Languages */}
          <div
            className="glass-panel rounded-2xl p-6 relative overflow-hidden"
            style={{ border: '1px solid rgba(0,255,136,0.15)' }}
          >
            <h3 className="font-mono-custom text-xs tracking-widest uppercase mb-6" style={{ color: '#00ff88' }}>
              🧬 Top Languages
            </h3>
            <div className="flex flex-col gap-3">
              {languages.map((lang, i) => (
                <div key={lang.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-mono-custom text-xs" style={{ color: 'rgba(232,224,208,0.8)' }}>
                      {lang.name}
                    </span>
                    <span className="font-mono-custom text-xs" style={{ color: lang.color }}>
                      {lang.percent}%
                    </span>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: animated ? `${lang.percent}%` : '0%',
                        background: lang.color,
                        boxShadow: `0 0 8px ${lang.color}80`,
                        transition: `width 0.9s cubic-bezier(0.34,1.56,0.64,1) ${0.1 * i}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Streak Banner */}
        <div
          className="glass-panel rounded-2xl p-6 mb-8 relative overflow-hidden"
          style={{
            border: '1px solid rgba(0,229,255,0.15)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease 0.55s',
          }}
        >
          <div className="flex flex-col md:flex-row items-center justify-around gap-6 text-center">
            {[
              { label: 'Current Streak', value: '14 days', icon: '🔥', color: '#f0c040' },
              { label: 'Longest Streak', value: '42 days', icon: '⚡', color: '#00e5ff' },
              { label: 'Total Contributions', value: '544', icon: '✨', color: '#00ff88' },
            ].map(item => (
              <div key={item.label} className="flex flex-col items-center gap-1">
                <span className="text-3xl">{item.icon}</span>
                <span
                  className="font-mono-custom text-2xl font-bold"
                  style={{ color: item.color, textShadow: `0 0 14px ${item.color}60` }}
                >
                  {item.value}
                </span>
                <span className="font-crimson text-sm" style={{ color: 'rgba(232,224,208,0.55)' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub profile link */}
        <div
          className="text-center mt-4"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.7s',
          }}
        >
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-3 rounded-xl font-mono-custom text-sm tracking-widest uppercase transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(240,192,64,0.25)',
              color: '#f0c040',
              cursor: 'none',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(240,192,64,0.1)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 8px 24px rgba(240,192,64,0.2)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.04)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
            }}
            aria-label="View Aditya Rasal's GitHub profile"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}