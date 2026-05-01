'use client';
import React, { useEffect, useRef, useState } from 'react';

const EXPERIENCES = [
  {
    role: 'Creative Developer & 3D Artist',
    company: 'Freelance',
    period: 'Jan 2024 – Present',
    type: 'Work',
    color: '#f0c040',
    bullets: [
      '14+ immersive digital realms crafted for global clients',
      '14 diverse projects spanning web, mobile, 3D, and AI',
      'Specializing in Three.js, WebGL, and Unreal Engine environments',
      'Building bespoke interactive experiences that blur reality and magic',
    ],
  },
  {
    role: 'Open Source Contributor',
    company: 'GitHub',
    period: 'Jun 2023 – Present',
    type: 'Open Source',
    color: '#00e5ff',
    bullets: [
      'Jarvis Voice AI — intelligent voice assistant with NLP pipeline',
      'KinePrint 2.0 — gesture-controlled 3D printing interface',
      'Active contributor to developer tooling and creative coding libraries',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'BSc Computer Science',
    institution: 'Savitribai Phule Pune University',
    period: '2023 – 2027',
    color: '#00ff88',
    detail: 'Core focus: Algorithms, Data Structures, Software Engineering, AI/ML fundamentals',
  },
  {
    degree: 'Advanced 3D & Game Development',
    institution: 'Self-Taught',
    period: '2023 – Present',
    color: '#f0c040',
    detail: 'Blender, Unreal Engine 5, Three.js, WebGL, Shader programming',
  },
  {
    degree: 'Cloud & AI Fundamentals',
    institution: 'AWS / Google Cloud',
    period: '2024',
    color: '#00e5ff',
    detail: 'AWS Cloud Practitioner, Google Cloud Essentials, AI/ML on cloud platforms',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setVisible(true)),
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      aria-label="Work experience and education"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div
          className="text-center mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease',
          }}
        >
          <p className="font-mono-custom text-xs tracking-[0.4em] uppercase mb-4" style={{ color: '#8b0000' }}>
            ✦ THE CHRONICLES ✦
          </p>
          <h2 className="section-heading">Experience & Education</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience timeline */}
          <div>
            <h3
              className="font-cinzel font-bold text-xl mb-10 tracking-widest"
              style={{ color: '#f0c040' }}
            >
              Work Expeditions
            </h3>
            <div className="relative">
              {/* Timeline line */}
              <div
                className="absolute left-4 top-0 bottom-0 w-px"
                style={{
                  background: 'linear-gradient(180deg, #8b0000, #f0c040, #00e5ff)',
                  opacity: visible ? 1 : 0,
                  transition: 'opacity 1s ease 0.5s',
                }}
                aria-hidden="true"
              />

              <div className="space-y-10 pl-12">
                {EXPERIENCES.map((exp, i) => (
                  <div
                    key={exp.role}
                    className="relative"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateX(0)' : 'translateX(-30px)',
                      transition: `all 0.8s ease ${i * 200 + 300}ms`,
                    }}
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute -left-9 top-1 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{
                        background: '#0a0a0f',
                        borderColor: exp.color,
                        boxShadow: `0 0 12px ${exp.color}80`,
                      }}
                      aria-hidden="true"
                    >
                      <div className="w-2 h-2 rounded-full" style={{ background: exp.color }} />
                    </div>

                    <div
                      className="glass-panel rounded-xl p-6"
                      style={{ border: `1px solid ${exp.color}22` }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <h4 className="font-cinzel font-bold text-base" style={{ color: exp.color }}>
                            {exp.role}
                          </h4>
                          <p className="font-mono-custom text-xs tracking-widest mt-1" style={{ color: 'rgba(232,224,208,0.5)' }}>
                            {exp.company}
                          </p>
                        </div>
                        <span
                          className="font-mono-custom text-xs px-3 py-1 rounded-full"
                          style={{
                            background: `${exp.color}15`,
                            border: `1px solid ${exp.color}30`,
                            color: exp.color,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {exp.period}
                        </span>
                      </div>
                      <ul className="space-y-2 mt-4">
                        {exp.bullets.map((bullet, bi) => (
                          <li key={bi} className="flex items-start gap-2 font-crimson text-base" style={{ color: 'rgba(232,224,208,0.7)' }}>
                            <span style={{ color: exp.color, flexShrink: 0, marginTop: '2px' }}>▸</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3
              className="font-cinzel font-bold text-xl mb-10 tracking-widest"
              style={{ color: '#00e5ff' }}
            >
              Arcane Studies
            </h3>
            <div className="space-y-6">
              {EDUCATION.map((edu, i) => (
                <div
                  key={edu.degree}
                  className="glass-panel rounded-xl p-6 transition-all duration-400"
                  style={{
                    border: `1px solid ${edu.color}22`,
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(30px)',
                    transition: `all 0.8s ease ${i * 200 + 400}ms`,
                    cursor: 'none',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${edu.color}55`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px ${edu.color}15`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${edu.color}22`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <h4 className="font-cinzel font-bold text-base" style={{ color: edu.color }}>
                      {edu.degree}
                    </h4>
                    <span
                      className="font-mono-custom text-xs px-2 py-1 rounded"
                      style={{
                        background: `${edu.color}12`,
                        color: edu.color,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p className="font-mono-custom text-xs tracking-wide mb-3" style={{ color: 'rgba(232,224,208,0.5)' }}>
                    {edu.institution}
                  </p>
                  <p className="font-crimson text-base italic" style={{ color: 'rgba(232,224,208,0.65)' }}>
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}