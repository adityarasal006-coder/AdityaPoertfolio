'use client';
import React, { useState, useEffect, useRef } from 'react';
import AppImage from '../../components/ui/AppImage';

type Category = 'All' | 'Web' | 'Mobile' | 'AI' | '3D';

interface Project {
  id: number;
  title: string;
  desc: string;
  category: Category;
  tech: string[];
  image: string;
  imageAlt: string;
  link: string;
  color: string;
}

const PROJECTS: Project[] = [
{
  id: 1, title: 'Yucca Clone', desc: 'Pixel-perfect recreation of the Yucca plant care app with animated onboarding.',
  category: 'Web', tech: ['HTML', 'CSS', 'JS'], image: "https://images.unsplash.com/photo-1703180082812-f231b346859d",
  imageAlt: 'Lush green tropical plant on dark wooden table, moody studio lighting', link: '#', color: '#00ff88'
},
{
  id: 2, title: 'Apple Clone', desc: 'Full Apple.com recreation with GSAP scroll animations and 3D product showcase.',
  category: 'Web', tech: ['HTML', 'CSS', 'GSAP'], image: "https://images.unsplash.com/photo-1554994610-7897470458df",
  imageAlt: 'Sleek silver laptop on minimalist white desk, clean product photography', link: '#', color: '#00e5ff'
},
{
  id: 3, title: 'TCS Clone', desc: 'Corporate TCS website reimagined with modern dark aesthetics and micro-interactions.',
  category: 'Web', tech: ['React', 'CSS', 'JS'], image: "https://images.unsplash.com/photo-1522420051648-6a56729c68cd",
  imageAlt: 'Corporate glass office building at dusk with blue ambient lighting', link: '#', color: '#f0c040'
},
{
  id: 4, title: 'Tables Portfolio', desc: 'Interactive data tables with real-time filtering, sorting, and CSV export.',
  category: 'Web', tech: ['HTML', 'CSS', 'JS'], image: "https://img.rocket.new/generatedImages/rocket_gen_img_13e17ec1e-1774515743644.png",
  imageAlt: 'Data analytics dashboard with colorful charts on dark monitor screen', link: '#', color: '#8b0000'
},
{
  id: 5, title: 'Personal Portfolio v1', desc: 'My first portfolio — minimal dark theme, the origin story of the Sorcerer.',
  category: 'Web', tech: ['HTML', 'CSS', 'JS'], image: "https://images.unsplash.com/photo-1701698942908-48b9e22c8e12",
  imageAlt: 'Portfolio website wireframe on screen with dark background and neon code', link: '#', color: '#f0c040'
},
{
  id: 6, title: 'KinePrint 2.0', desc: 'Gesture-controlled 3D printing interface using computer vision and WebGL.',
  category: 'AI', tech: ['Python', 'WebGL', 'CV'], image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f2795f71-1772084648814.png",
  imageAlt: 'Industrial 3D printer in operation with orange filament, dramatic workshop lighting', link: '#', color: '#00ff88'
},
{
  id: 7, title: 'Jarvis Voice AI', desc: 'Intelligent voice assistant with NLP, custom wake word, and home automation.',
  category: 'AI', tech: ['Python', 'NLP', 'Web Audio'], image: "https://img.rocket.new/generatedImages/rocket_gen_img_15afdb008-1772093387845.png",
  imageAlt: 'AI neural network visualization with glowing blue nodes on black background', link: '#', color: '#00e5ff'
},
{
  id: 8, title: 'AetherForge', desc: 'Immersive 3D world builder — create, sculpt, and share procedural environments.',
  category: '3D', tech: ['Three.js', 'WebGL', 'GLSL'], image: "https://images.unsplash.com/photo-1684177125022-4aa763748420",
  imageAlt: 'Abstract 3D landscape with glowing purple and blue terrain under starry sky', link: '#', color: '#cc44ff'
},
{
  id: 9, title: 'RuneCompiler', desc: 'Visual code editor that transpiles runic spell syntax into JavaScript functions.',
  category: 'Web', tech: ['JS', 'Parser', 'CSS'], image: "https://images.unsplash.com/photo-1518933165971-611dbc9c412d",
  imageAlt: 'Code editor with dark theme and colorful syntax highlighting on developer screen', link: '#', color: '#f0c040'
},
{
  id: 10, title: 'Phantom AR', desc: 'Augmented reality ghost hunt mobile app with WebXR and spatial audio.',
  category: 'Mobile', tech: ['WebXR', 'JS', 'Web Audio'], image: "https://images.unsplash.com/photo-1704308620645-f8afd2e5d8a5",
  imageAlt: 'Mobile phone with augmented reality overlay in dark atmospheric corridor', link: '#', color: '#8b0000'
},
{
  id: 11, title: 'Solaris Dashboard', desc: 'Solar energy monitoring dashboard with real-time WebSocket data and D3 charts.',
  category: 'Web', tech: ['React', 'D3', 'WebSocket'], image: "https://img.rocket.new/generatedImages/rocket_gen_img_1489cf74d-1772057498966.png",
  imageAlt: 'Solar panels on rooftop at golden hour with warm sunlight, clean energy installation', link: '#', color: '#f0c040'
},
{
  id: 12, title: 'NeuroSketch', desc: 'AI-powered drawing app that predicts your sketch intent and auto-completes artwork.',
  category: 'AI', tech: ['TensorFlow.js', 'Canvas', 'React'], image: "https://images.unsplash.com/photo-1654415805575-55dd61a7dfb8",
  imageAlt: 'Digital art tablet with stylus on desk, artistic illustration glowing on screen', link: '#', color: '#00e5ff'
},
{
  id: 13, title: 'Voxel Sanctum', desc: 'Minecraft-inspired voxel engine built entirely in Three.js with procedural generation.',
  category: '3D', tech: ['Three.js', 'WASM', 'GLSL'], image: "https://img.rocket.new/generatedImages/rocket_gen_img_15c4320fb-1772321055543.png",
  imageAlt: 'Colorful voxel game world with blocky terrain and vibrant pixelated landscape', link: '#', color: '#00ff88'
},
{
  id: 14, title: 'Chronos Mobile', desc: 'Minimalist time-tracking mobile app with gesture-based entry and habit analytics.',
  category: 'Mobile', tech: ['React Native', 'SQLite'], image: "https://img.rocket.new/generatedImages/rocket_gen_img_146a07986-1773036044052.png",
  imageAlt: 'Minimalist mobile app mockup on smartphone with dark productivity interface', link: '#', color: '#cc44ff'
}];


const CATEGORIES: Category[] = ['All', 'Web', 'Mobile', 'AI', '3D'];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const filtered = activeFilter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      aria-label="Portfolio projects">

      <div
        className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, rgba(204,68,255,0.05) 0%, transparent 70%)' }} />


      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease'
          }}>

          <p className="font-mono-custom text-xs tracking-[0.4em] uppercase mb-4" style={{ color: '#8b0000' }}>
            ✦ THE VAULT ✦
          </p>
          <h2 className="section-heading">Digital Realms</h2>
          <p className="font-crimson text-lg mt-4" style={{ color: 'rgba(232,224,208,0.6)' }}>
            14 immersive projects conjured from code and imagination
          </p>
        </div>

        {/* Filter bar */}
        <div
          className="flex justify-center gap-3 mb-12 flex-wrap"
          role="group"
          aria-label="Filter projects by category"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.3s'
          }}>

          {CATEGORIES.map((cat) =>
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            aria-pressed={activeFilter === cat}
            className="px-5 py-2 rounded-full font-mono-custom text-xs tracking-widest uppercase transition-all duration-300"
            style={{
              background: activeFilter === cat ? 'linear-gradient(135deg, #8b0000, #5a0000)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${activeFilter === cat ? '#f0c040' : 'rgba(255,255,255,0.08)'}`,
              color: activeFilter === cat ? '#f0c040' : 'rgba(232,224,208,0.5)',
              boxShadow: activeFilter === cat ? '0 4px 20px rgba(240,192,64,0.2)' : 'none',
              cursor: 'none'
            }}>

              {cat}
            </button>
          )}
        </div>

        {/* Projects grid */}
        {/* BENTO AUDIT: 14 cards, 4-col desktop, last row: card 13 col-span-2, card 14 col-span-2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((project, i) => {
            const isLastRowLeft = filtered.length % 4 !== 0 && i === filtered.length - 2 && filtered.length % 4 === 2;
            const isLastRowRight = filtered.length % 4 !== 0 && i === filtered.length - 1 && filtered.length % 4 === 2;
            const colSpan = isLastRowLeft || isLastRowRight ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <div
                key={project.id}
                className={`project-card group ${colSpan}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.6s ease ${i % 8 * 80}ms`,
                  minHeight: '320px',
                  cursor: 'none'
                }}
                role="article"
                aria-label={project.title}>

                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <AppImage
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />

                  {/* Scrim */}
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(0deg, rgba(10,10,15,0.85) 0%, rgba(10,10,15,0.3) 50%, transparent 100%)' }} />

                  {/* Category badge */}
                  <span
                    className="absolute top-3 right-3 px-2 py-1 rounded font-mono-custom text-xs tracking-widest"
                    style={{
                      background: `${project.color}22`,
                      border: `1px solid ${project.color}44`,
                      color: project.color
                    }}>

                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-cinzel font-bold text-base mb-2" style={{ color: project.color }}>
                    {project.title}
                  </h3>
                  <p className="font-crimson text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,224,208,0.65)' }}>
                    {project.desc}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) =>
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded font-mono-custom text-xs"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        color: 'rgba(232,224,208,0.5)',
                        border: '1px solid rgba(255,255,255,0.06)'
                      }}>

                        {t}
                      </span>
                    )}
                  </div>

                  {/* Link */}
                  <a
                    href={project.link}
                    className="font-mono-custom text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-2 group/link"
                    style={{ color: project.color, cursor: 'none' }}
                    aria-label={`View ${project.title} project`}>

                    View Realm
                    <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                  </a>
                </div>

                {/* Rune border glow on hover */}
                <div
                  className="absolute inset-0 rounded pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{
                    boxShadow: `inset 0 0 0 1px ${project.color}44, 0 0 30px ${project.color}15`,
                    borderRadius: 'var(--radius)'
                  }}
                  aria-hidden="true" />

              </div>);

          })}
        </div>
      </div>
    </section>);

}