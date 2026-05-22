import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const founders = [
  {
    num: '01',
    role: 'Founder',
    first: 'Prajwal',
    last: 'R.',
    bio: "I built ClaudeWithCoffee because I believe the best ideas don't happen behind screens alone — they happen when great minds share a table. My obsession with technology, community, and coffee led me here. This isn't just a café. It's the movement I always wanted to be part of, so I built it.",
    sig: 'Prajwal R.',
    delay: 0,
  },
  {
    num: '02',
    role: 'Co-Founder',
    first: 'Triveni',
    last: 'K.',
    bio: 'I care deeply about how spaces make people feel. Every detail at ClaudeWithCoffee — the warmth, the culture, the energy in the room — that\'s intentional, and that\'s mine. I joined this journey because I wanted to build something people genuinely love walking into every single day.',
    sig: 'Triveni K.',
    delay: 0.12,
  },
];

export default function Founders() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.founders-anim', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
      gsap.from('.founder-card', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.founders-grid', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="founders"
      ref={sectionRef}
      style={{
        padding: 'clamp(5rem, 10vw, 9rem) 5vw',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid var(--border-c)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 0%, rgba(139,58,28,.12) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />
      <p
        className="founders-anim"
        style={{
          fontFamily: 'var(--ff-sans)',
          fontSize: '0.65rem',
          fontWeight: 700,
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: 'var(--amber)',
          marginBottom: '1.2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.8rem',
          justifyContent: 'center',
        }}
      >
        <span style={{ flex: 1, height: '1px', background: 'var(--border-c)', maxWidth: '120px' }} />
        The Minds Behind It
        <span style={{ flex: 1, height: '1px', background: 'var(--border-c)', maxWidth: '120px' }} />
      </p>
      <h2
        className="founders-anim"
        style={{
          fontFamily: 'var(--ff-display)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          fontWeight: 900,
          textAlign: 'center',
          color: 'var(--parch)',
          letterSpacing: '-0.02em',
          marginBottom: '0.6rem',
        }}
      >
        Meet the <em style={{ color: 'var(--amber)' }}>Founders</em>
      </h2>
      <p
        className="founders-anim"
        style={{
          fontFamily: 'var(--ff-italic)',
          fontSize: '1.05rem',
          fontStyle: 'italic',
          textAlign: 'center',
          color: 'var(--parch)',
          opacity: 0.45,
          marginBottom: '4.5rem',
        }}
      >
        Built by two people who believed Bangalore deserved better.
      </p>

      <div
        className="founders-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2px',
          maxWidth: '900px',
          margin: '0 auto',
        }}
      >
        {founders.map((f) => (
          <div
            key={f.num}
            className="founder-card"
            style={{
              position: 'relative',
              padding: '3.5rem 3rem',
              border: '1px solid var(--border-c)',
              background: 'var(--glass)',
              overflow: 'hidden',
              transition: 'border-color 0.4s, background 0.4s',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(212,134,43,.45)';
              el.style.background = 'rgba(212,134,43,.05)';
              const line = el.querySelector('.top-line') as HTMLElement;
              if (line) line.style.opacity = '1';
              const num = el.querySelector('.card-num') as HTMLElement;
              if (num) num.style.opacity = '0.1';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = 'var(--border-c)';
              el.style.background = 'var(--glass)';
              const line = el.querySelector('.top-line') as HTMLElement;
              if (line) line.style.opacity = '0';
              const num = el.querySelector('.card-num') as HTMLElement;
              if (num) num.style.opacity = '0.04';
            }}
          >
            <div
              className="top-line"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: 'linear-gradient(to right, transparent, var(--amber), transparent)',
                opacity: 0,
                transition: 'opacity 0.4s',
              }}
            />
            <div
              className="card-num"
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: '7rem',
                fontWeight: 900,
                color: 'var(--amber)',
                opacity: 0.04,
                position: 'absolute',
                bottom: '-1rem',
                right: '1.5rem',
                lineHeight: 1,
                pointerEvents: 'none',
                transition: 'opacity 0.4s',
              }}
            >
              {f.num}
            </div>
            <div
              style={{
                fontFamily: 'var(--ff-sans)',
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--amber)',
                marginBottom: '1.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              <span style={{ width: '18px', height: '1px', background: 'var(--amber)' }} />
              {f.role}
            </div>
            <h3
              style={{
                fontFamily: 'var(--ff-display)',
                fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)',
                fontWeight: 900,
                color: 'var(--parch)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              {f.first}
              <span style={{ display: 'block', fontStyle: 'italic', color: 'var(--gold)' }}>{f.last}</span>
            </h3>
            <div style={{ width: '40px', height: '1px', background: 'var(--border-c)', margin: '1.8rem 0' }} />
            <p
              style={{
                fontFamily: 'var(--ff-body)',
                fontSize: '0.875rem',
                lineHeight: 1.85,
                color: 'var(--parch)',
                opacity: 0.5,
                fontWeight: 300,
                maxWidth: '320px',
              }}
            >
              {f.bio}
            </p>
            <div
              style={{
                fontFamily: 'var(--ff-italic)',
                fontSize: '1.3rem',
                fontStyle: 'italic',
                color: 'var(--amber)',
                opacity: 0.6,
                marginTop: '2rem',
                letterSpacing: '0.02em',
              }}
            >
              {f.sig}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 700px) {
          .founders-grid { grid-template-columns: 1fr !important; }
          .founder-card { padding: 2.5rem 2rem !important; }
        }
      `}</style>
    </section>
  );
}
