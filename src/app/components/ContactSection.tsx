'use client';
import React, { useState, useRef, useEffect } from 'react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [shaking, setShaking] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setVisible(true)),
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = 'Your name is required, young sorcerer.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'A valid owl address is required.';
    if (!form.subject.trim()) errs.subject = 'What is the nature of your quest?';
    if (!form.message.trim() || form.message.length < 20) errs.message = 'Your message must be at least 20 characters.';
    return errs;
  };

  const spawnParticles = () => {
    if (!formRef.current) return;
    const rect = formRef.current.getBoundingClientRect();
    const colors = ['#f0c040', '#00e5ff', '#8b0000', '#00ff88'];
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        width: 6px; height: 6px;
        border-radius: 50%;
        background: ${colors[i % colors.length]};
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top + rect.height / 2}px;
        pointer-events: none;
        z-index: 9999;
        box-shadow: 0 0 8px ${colors[i % colors.length]};
        animation: sparkle-fade 1.2s ease-out forwards;
        --dx: ${(Math.random() - 0.5) * 300}px;
        --dy: ${(Math.random() - 0.5) * 300}px;
      `;
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1200);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setShaking(true);
      setTimeout(() => setShaking(false), 600);
      return;
    }
    setErrors({});
    setSending(true);

    // EmailJS integration point
    // Replace with actual EmailJS serviceId, templateId, publicKey
    // await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY');
    await new Promise(resolve => setTimeout(resolve, 1800));

    setSending(false);
    setSent(true);
    spawnParticles();
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputStyle = (field: keyof FormErrors) => ({
    background: 'rgba(13,13,26,0.8)',
    border: `1px solid ${errors[field] ? '#8b0000' : 'rgba(240,192,64,0.15)'}`,
    color: '#e8e0d0',
    borderRadius: '0.5rem',
    padding: '0.875rem 1rem',
    width: '100%',
    fontFamily: 'var(--font-crimson)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
    cursor: 'none',
  });

  const CONTACT_INFO = [
    { icon: '📧', label: 'Email', value: 'aditya.rasal@example.com', color: '#f0c040' },
    { icon: '📍', label: 'Location', value: 'Pune, Maharashtra, India', color: '#00e5ff' },
    { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/adityarasal', color: '#00ff88' },
    { icon: '🐙', label: 'GitHub', value: 'github.com/adityarasal006-coder', color: '#cc44ff' },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      aria-label="Contact Aditya Rasal"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse at bottom, rgba(139,0,0,0.08) 0%, transparent 60%)' }}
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
            ✦ THE OWLERY ✦
          </p>
          <h2 className="section-heading">Send an Owl</h2>
          <p className="font-crimson text-lg mt-4 italic" style={{ color: 'rgba(232,224,208,0.6)' }}>
            Dispatch your message and an owl shall deliver it post-haste
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div
            className="space-y-6"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-30px)',
              transition: 'all 0.8s ease 0.3s',
            }}
          >
            <h3 className="font-cinzel font-bold text-xl" style={{ color: '#f0c040' }}>
              Coordinates of the Sorcerer
            </h3>
            {CONTACT_INFO.map((info, i) => (
              <div
                key={info.label}
                className="flex items-center gap-4 p-4 rounded-xl glass-panel transition-all duration-300"
                style={{
                  border: `1px solid ${info.color}22`,
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `all 0.6s ease ${i * 100 + 400}ms`,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${info.color}55`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 20px ${info.color}15`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = `${info.color}22`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{
                    background: `${info.color}15`,
                    border: `1px solid ${info.color}30`,
                  }}
                >
                  {info.icon}
                </div>
                <div>
                  <p className="font-mono-custom text-xs tracking-widest uppercase" style={{ color: info.color }}>
                    {info.label}
                  </p>
                  <p className="font-crimson text-base mt-0.5" style={{ color: 'rgba(232,224,208,0.8)' }}>
                    {info.value}
                  </p>
                </div>
              </div>
            ))}

            {/* Workplace needs marquee */}
            <div
              className="mt-8 rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(240,192,64,0.1)' }}
            >
              <div className="px-4 py-2" style={{ background: 'rgba(240,192,64,0.05)', borderBottom: '1px solid rgba(240,192,64,0.1)' }}>
                <p className="font-mono-custom text-xs tracking-widest" style={{ color: 'rgba(240,192,64,0.6)' }}>
                  METHODOLOGIES
                </p>
              </div>
              <div className="py-4 overflow-hidden">
                <div className="marquee-track">
                  {['Agile', 'Scrum', 'Kanban', 'TDD', 'CI/CD', 'DevOps', 'Design Thinking', 'GitOps', 'Agile', 'Scrum', 'Kanban', 'TDD', 'CI/CD', 'DevOps', 'Design Thinking', 'GitOps'].map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full font-mono-custom text-xs tracking-widest whitespace-nowrap flex-shrink-0"
                      style={{
                        background: 'rgba(0,229,255,0.08)',
                        border: '1px solid rgba(0,229,255,0.2)',
                        color: '#00e5ff',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(30px)',
              transition: 'all 0.8s ease 0.5s',
            }}
          >
            {sent ? (
              <div
                className="flex flex-col items-center justify-center h-full gap-6 text-center py-16"
                aria-live="polite"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
                  style={{
                    background: 'rgba(0,255,136,0.15)',
                    border: '2px solid #00ff88',
                    boxShadow: '0 0 40px rgba(0,255,136,0.3)',
                    animation: 'pulse-glow 2s ease-in-out infinite',
                  }}
                >
                  🦉
                </div>
                <h3 className="font-cinzel font-bold text-2xl" style={{ color: '#00ff88' }}>
                  Owl Dispatched!
                </h3>
                <p className="font-crimson text-lg italic" style={{ color: 'rgba(232,224,208,0.7)' }}>
                  Your owl has been dispatched! Aditya shall receive your message by moonrise.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="font-mono-custom text-xs tracking-widest uppercase px-6 py-3 rounded-lg transition-all duration-300"
                  style={{
                    background: 'rgba(240,192,64,0.1)',
                    border: '1px solid rgba(240,192,64,0.3)',
                    color: '#f0c040',
                    cursor: 'none',
                  }}
                >
                  Send Another Owl
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
                style={{
                  animation: shaking ? 'crucio-shake 0.5s ease' : 'none',
                }}
                aria-label="Contact form"
              >
                <style>{`
                  @keyframes crucio-shake {
                    0%, 100% { transform: translateX(0); }
                    15% { transform: translateX(-8px) rotate(-1deg); }
                    30% { transform: translateX(8px) rotate(1deg); }
                    45% { transform: translateX(-6px) rotate(-0.5deg); }
                    60% { transform: translateX(6px) rotate(0.5deg); }
                    75% { transform: translateX(-4px); }
                    90% { transform: translateX(4px); }
                  }
                `}</style>

                {/* Name */}
                <div>
                  <label className="block font-mono-custom text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(232,224,208,0.5)' }} htmlFor="contact-name">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Hermione Granger"
                    style={inputStyle('name')}
                    onFocus={e => {
                      (e.target as HTMLInputElement).style.borderColor = 'rgba(240,192,64,0.5)';
                      (e.target as HTMLInputElement).style.boxShadow = '0 0 16px rgba(240,192,64,0.15)';
                    }}
                    onBlur={e => {
                      (e.target as HTMLInputElement).style.borderColor = errors.name ? '#8b0000' : 'rgba(240,192,64,0.15)';
                      (e.target as HTMLInputElement).style.boxShadow = 'none';
                    }}
                    aria-required="true"
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="font-mono-custom text-xs mt-1" style={{ color: '#8b0000' }} role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block font-mono-custom text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(232,224,208,0.5)' }} htmlFor="contact-email">
                    Owl Address (Email)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="you@hogwarts.edu"
                    style={inputStyle('email')}
                    onFocus={e => {
                      (e.target as HTMLInputElement).style.borderColor = 'rgba(0,229,255,0.5)';
                      (e.target as HTMLInputElement).style.boxShadow = '0 0 16px rgba(0,229,255,0.15)';
                    }}
                    onBlur={e => {
                      (e.target as HTMLInputElement).style.borderColor = errors.email ? '#8b0000' : 'rgba(240,192,64,0.15)';
                      (e.target as HTMLInputElement).style.boxShadow = 'none';
                    }}
                    aria-required="true"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="font-mono-custom text-xs mt-1" style={{ color: '#8b0000' }} role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label className="block font-mono-custom text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(232,224,208,0.5)' }} htmlFor="contact-subject">
                    Nature of Your Quest
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={e => setForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="Hiring / Collaboration / Dark Arts"
                    style={inputStyle('subject')}
                    onFocus={e => {
                      (e.target as HTMLInputElement).style.borderColor = 'rgba(240,192,64,0.5)';
                      (e.target as HTMLInputElement).style.boxShadow = '0 0 16px rgba(240,192,64,0.15)';
                    }}
                    onBlur={e => {
                      (e.target as HTMLInputElement).style.borderColor = errors.subject ? '#8b0000' : 'rgba(240,192,64,0.15)';
                      (e.target as HTMLInputElement).style.boxShadow = 'none';
                    }}
                    aria-required="true"
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && (
                    <p id="subject-error" className="font-mono-custom text-xs mt-1" style={{ color: '#8b0000' }} role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block font-mono-custom text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(232,224,208,0.5)' }} htmlFor="contact-message">
                    Your Scroll
                  </label>
                  <textarea
                    id="contact-message"
                    value={form.message}
                    onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Write your message here..."
                    rows={5}
                    style={{
                      ...inputStyle('message'),
                      resize: 'vertical',
                      minHeight: '120px',
                    }}
                    onFocus={e => {
                      (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(240,192,64,0.5)';
                      (e.target as HTMLTextAreaElement).style.boxShadow = '0 0 16px rgba(240,192,64,0.15)';
                    }}
                    onBlur={e => {
                      (e.target as HTMLTextAreaElement).style.borderColor = errors.message ? '#8b0000' : 'rgba(240,192,64,0.15)';
                      (e.target as HTMLTextAreaElement).style.boxShadow = 'none';
                    }}
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="font-mono-custom text-xs mt-1" style={{ color: '#8b0000' }} role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full crimson-btn rounded-xl py-4 flex items-center justify-center gap-3 disabled:opacity-60"
                  style={{ cursor: 'none' }}
                  aria-label="Send message"
                >
                  <span>
                    {sending ? (
                      <span className="flex items-center gap-2">
                        <span
                          className="inline-block w-4 h-4 border-2 border-gold border-t-transparent rounded-full"
                          style={{ animation: 'crest-spin 0.8s linear infinite' }}
                          aria-hidden="true"
                        />
                        Dispatching Owl...
                      </span>
                    ) : (
                      '🦉 Dispatch the Owl'
                    )}
                  </span>
                </button>

                {/* EmailJS note */}
                <p className="font-mono-custom text-xs text-center" style={{ color: 'rgba(232,224,208,0.25)' }}>
                  {/* Connect EmailJS: replace SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY in handleSubmit */}
                  Powered by the Owlery · Secured by ancient wards
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}