'use client';
import React, { useState, useEffect, useRef } from 'react';

const TABS = ['Grimoire', 'Arsenal', 'Virtues', 'Tongues'] as const;
type Tab = typeof TABS[number];

const SKILLS = [
  { name: 'HTML5', pct: 65, color: '#f0c040' },
  { name: 'CSS3', pct: 65, color: '#00e5ff' },
  { name: 'C', pct: 60, color: '#8b0000' },
  { name: 'C++', pct: 60, color: '#00ff88' },
  { name: 'JavaScript', pct: 45, color: '#f0c040' },
  { name: 'Java', pct: 40, color: '#00e5ff' },
  { name: 'Blender', pct: 55, color: '#8b0000' },
  { name: 'Unreal Engine', pct: 40, color: '#00ff88' },
  { name: 'Three.js', pct: 35, color: '#f0c040' },
  { name: 'Git / GitHub', pct: 70, color: '#00e5ff' },
];

const TOOLS = [
  'VS Code', 'Claude AI', 'Qoder', 'Xcode', 'Copilot', 'Blackbox AI',
  'Manus AI', 'Canva', 'Blender', 'Unreal Engine', 'Git', 'GitHub',
];

const SOFT_SKILLS = [
  'Problem Solving', 'Creative Thinking', 'Team Collaboration',
  'Fast Learner', 'Attention to Detail', 'Communication',
  'Time Management', 'Adaptability', 'Leadership', 'Critical Analysis',
];

const LANGUAGES = [
  { name: 'English', level: 'Professional', pct: 90, color: '#00e5ff' },
  { name: 'Hindi', level: 'Native', pct: 100, color: '#f0c040' },
  { name: 'Marathi', level: 'Native', pct: 100, color: '#00ff88' },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<Tab>('Grimoire');
  const [visible, setVisible] = useState(false);
  const [barsAnimated, setBarsAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setVisible(true);
            setTimeout(() => setBarsAnimated(true), 400);
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Reset bars on tab change
  useEffect(() => {
    setBarsAnimated(false);
    const t = setTimeout(() => setBarsAnimated(true), 200);
    return () => clearTimeout(t);
  }, [activeTab]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      aria-label="Skills and expertise"
    >
      {/* Background decoration */}
      <div
        className="absolute bottom-0 left-0 w-80 h-80 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.05) 0%, transparent 70%)' }}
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
            ✦ THE GRIMOIRE ✦
          </p>
          <h2 className="section-heading">Spell Compendium</h2>
        </div>

        {/* Tab bar */}
        <div
          className="flex justify-center gap-2 mb-12 flex-wrap"
          role="tablist"
          aria-label="Skills categories"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.3s',
          }}
        >
          {TABS.map(tab => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className="px-6 py-2.5 font-mono-custom text-xs tracking-widest uppercase rounded-lg transition-all duration-300"
              style={{
                background: activeTab === tab
                  ? 'linear-gradient(135deg, #8b0000, #5a0000)'
                  : 'rgba(255,255,255,0.04)',
                border: `1px solid ${activeTab === tab ? '#f0c040' : 'rgba(255,255,255,0.08)'}`,
                color: activeTab === tab ? '#f0c040' : 'rgba(232,224,208,0.5)',
                boxShadow: activeTab === tab ? '0 4px 20px rgba(240,192,64,0.2)' : 'none',
                cursor: 'none',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div
          role="tabpanel"
          aria-label={`${activeTab} content`}
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        >
          {/* Grimoire — Skill bars */}
          {activeTab === 'Grimoire' && (
            <div className="grid md:grid-cols-2 gap-6">
              {SKILLS.map((skill, i) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-mono-custom text-sm tracking-wide" style={{ color: 'rgba(232,224,208,0.9)' }}>
                      {skill.name}
                    </span>
                    <span className="font-mono-custom text-xs" style={{ color: skill.color }}>
                      {skill.pct}%
                    </span>
                  </div>
                  <div
                    className="w-full h-1 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                  >
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: `${skill.pct}%`,
                        background: `linear-gradient(90deg, #8b0000, ${skill.color})`,
                        boxShadow: `0 0 8px ${skill.color}80`,
                        height: '4px',
                        borderRadius: '2px',
                        transformOrigin: 'left',
                        transform: barsAnimated ? `scaleX(1)` : 'scaleX(0)',
                        transition: `transform 1.2s cubic-bezier(0.2,0.8,0.2,1) ${i * 80}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Arsenal — Tools */}
          {activeTab === 'Arsenal' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {TOOLS.map((tool, i) => (
                <div
                  key={tool}
                  className="glass-panel rounded-xl p-4 text-center transition-all duration-300 hover:scale-105"
                  style={{
                    border: '1px solid rgba(240,192,64,0.1)',
                    cursor: 'none',
                    opacity: barsAnimated ? 1 : 0,
                    transform: barsAnimated ? 'translateY(0)' : 'translateY(20px)',
                    transition: `all 0.5s ease ${i * 60}ms`,
                    boxShadow: 'none',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(240,192,64,0.5)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 24px rgba(240,192,64,0.15)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(240,192,64,0.1)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                  }}
                >
                  <div className="font-mono-custom text-sm tracking-wide" style={{ color: 'rgba(232,224,208,0.85)' }}>
                    {tool}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Virtues — Soft Skills */}
          {activeTab === 'Virtues' && (
            <div className="flex flex-wrap gap-3 justify-center">
              {SOFT_SKILLS.map((skill, i) => {
                const hue = i % 3;
                const colors = ['#f0c040', '#00e5ff', '#00ff88'];
                return (
                  <span
                    key={skill}
                    className="px-5 py-2.5 rounded-full font-crimson text-base italic transition-all duration-300"
                    style={{
                      background: `rgba(${hue === 0 ? '240,192,64' : hue === 1 ? '0,229,255' : '0,255,136'}, 0.08)`,
                      border: `1px solid rgba(${hue === 0 ? '240,192,64' : hue === 1 ? '0,229,255' : '0,255,136'}, 0.25)`,
                      color: colors[hue],
                      opacity: barsAnimated ? 1 : 0,
                      transform: barsAnimated ? 'scale(1)' : 'scale(0.8)',
                      transition: `all 0.4s ease ${i * 60}ms`,
                      cursor: 'none',
                    }}
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
          )}

          {/* Tongues — Languages */}
          {activeTab === 'Tongues' && (
            <div className="space-y-8 max-w-lg mx-auto">
              {LANGUAGES.map((lang, i) => (
                <div key={lang.name} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-cinzel font-bold text-xl" style={{ color: lang.color }}>
                        {lang.name}
                      </span>
                      <span className="ml-3 font-mono-custom text-xs tracking-widest" style={{ color: 'rgba(232,224,208,0.4)' }}>
                        {lang.level}
                      </span>
                    </div>
                    <span className="font-mono-custom text-sm" style={{ color: lang.color }}>
                      {lang.pct}%
                    </span>
                  </div>
                  <div
                    className="w-full h-2 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                  >
                    <div
                      style={{
                        width: `${lang.pct}%`,
                        height: '8px',
                        borderRadius: '4px',
                        background: `linear-gradient(90deg, #8b0000, ${lang.color})`,
                        boxShadow: `0 0 12px ${lang.color}80`,
                        transformOrigin: 'left',
                        transform: barsAnimated ? 'scaleX(1)' : 'scaleX(0)',
                        transition: `transform 1.4s cubic-bezier(0.2,0.8,0.2,1) ${i * 150}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}