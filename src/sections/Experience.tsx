import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    num: '01',
    title: 'Deep Work Zones',
    body: 'Acoustically designed pods and open tables built for flow state. Fast fibre, zero distractions, endless espresso.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '42px', height: '42px', stroke: 'var(--amber)', fill: 'none', strokeWidth: 1.2, flexShrink: 0, marginBottom: '2rem' }}>
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Claude AI Terminals',
    body: 'Every seat has dedicated Claude access. Brainstorm, debug, design, write — with full AI capability woven into your workflow.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '42px', height: '42px', stroke: 'var(--amber)', fill: 'none', strokeWidth: 1.2, flexShrink: 0, marginBottom: '2rem' }}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l3 3" />
        <path d="M5.7 5.7A9 9 0 0 1 21 12" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Community Networking',
    body: 'Weekly curated events, founder meetups, and dev sprints. Meet your next co-founder over a perfect pour-over.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '42px', height: '42px', stroke: 'var(--amber)', fill: 'none', strokeWidth: 1.2, flexShrink: 0, marginBottom: '2rem' }}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Specialty Coffee Bar',
    body: 'Single-origin beans, expert baristas, and a menu that goes from sunrise espresso to cold brew midnight. Great work deserves great fuel.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '42px', height: '42px', stroke: 'var(--amber)', fill: 'none', strokeWidth: 1.2, flexShrink: 0, marginBottom: '2rem' }}>
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Workshop Studio',
    body: 'Bookable private room. Projector, whiteboards, broadcast setup. Host a talk, run a sprint, record a podcast.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '42px', height: '42px', stroke: 'var(--amber)', fill: 'none', strokeWidth: 1.2, flexShrink: 0, marginBottom: '2rem' }}>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    num: '06',
    title: 'Global Community',
    body: 'Developers, designers, founders, and digital nomads — sharing one table, one mission: build something worth building.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ width: '42px', height: '42px', stroke: 'var(--amber)', fill: 'none', strokeWidth: 1.2, flexShrink: 0, marginBottom: '2rem' }}>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.exp-header-anim', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
      gsap.from('.exp-card', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.exp-grid', start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>, i: number) => {
    const card = cardRefs.current[i];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(card, { rotationY: x * 0.02, rotationX: -y * 0.02, duration: 0.4, ease: 'power2.out' });
  };

  const handleLeave = (i: number) => {
    const card = cardRefs.current[i];
    if (!card) return;
    gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.6, ease: 'power3.out' });
  };

  const spans: [number, number][] = [
    [1, 5],
    [5, 9],
    [9, 13],
    [1, 7],
    [7, 10],
    [10, 13],
  ];

  return (
    <section id="experience" ref={sectionRef} className="section" style={{ padding: 'clamp(5rem, 12vw, 11rem) 5vw', position: 'relative' }}>
      <div className="exp-header" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '5rem', gap: '3rem', flexWrap: 'wrap' }}>
        <div>
          <p className="sec-kicker exp-header-anim">What Awaits</p>
          <h2 className="sec-title exp-header-anim" style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5rem)' }}>
            The<br /><em>Experience</em>
          </h2>
        </div>
        <p className="exp-header-anim" style={{ fontFamily: 'var(--ff-body)', fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--parch)', opacity: 0.5, maxWidth: '380px', fontWeight: 300 }}>
          Six dimensions of an environment built to make you produce the best work of your life.
        </p>
      </div>

      <div className="exp-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gridTemplateRows: 'auto auto', gap: '2px' }}>
        {cards.map((c, i) => (
          <div
            key={c.num}
            ref={(el) => { cardRefs.current[i] = el; }}
            onMouseMove={(e) => handleMove(e, i)}
            onMouseEnter={(e) => {
              handleLeave(i);
              const el = e.currentTarget;
              el.style.borderColor = 'var(--amber)';
              el.style.background = 'rgba(212,134,43,.06)';
            }}
            onMouseLeave={(e) => {
              handleLeave(i);
              const el = e.currentTarget;
              el.style.borderColor = 'var(--border-c)';
              el.style.background = 'var(--glass)';
            }}
            className="exp-card"
            style={{
              gridColumn: `${spans[i][0]} / ${spans[i][1]}`,
              background: 'var(--glass)',
              border: '1px solid var(--border-c)',
              padding: '3rem 2.5rem',
              position: 'relative',
              overflow: 'hidden',
              transition: 'border-color 0.4s, background 0.4s',
              perspective: '600px',
            }}
          >
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: '5rem', fontWeight: 900, color: 'var(--amber)', opacity: 0.08, position: 'absolute', top: '0.5rem', right: '1rem', lineHeight: 1, transition: 'opacity 0.4s', pointerEvents: 'none' }}>
              {c.num}
            </div>
            {c.icon}
            <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.45rem', fontWeight: 700, color: 'var(--parch)', marginBottom: '0.9rem', lineHeight: 1.15 }}>{c.title}</h3>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.8, color: 'var(--parch)', opacity: 0.5, fontWeight: 300 }}>{c.body}</p>
            <div className="exp-card-arrow" style={{ position: 'absolute', bottom: '2rem', right: '2rem', width: '32px', height: '32px', border: '1px solid var(--border-c)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transform: 'translateX(-6px)', transition: 'opacity 0.3s, transform 0.3s' }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 7h10M7 2l5 5-5 5" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .exp-card:hover .exp-card-num { opacity: 0.18 !important; }
        .exp-card:hover .exp-card-arrow { opacity: 1 !important; transform: translateX(0) !important; }
        @media (max-width: 900px) {
          .exp-card { grid-column: 1 / -1 !important; }
          .exp-header { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </section>
  );
}
