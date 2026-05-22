import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export default function Visit() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.visit-anim', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="visit"
      ref={sectionRef}
      className="section"
      style={{
        padding: 'clamp(5rem, 12vw, 11rem) 5vw',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 60%, rgba(139,58,28,.25) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <p className="sec-kicker visit-anim" style={{ justifyContent: 'center' }}>
        Come In
      </p>
      <h2
        className="sec-title visit-anim"
        style={{
          fontSize: 'clamp(3.5rem, 9vw, 9rem)',
          lineHeight: 0.9,
          letterSpacing: '-0.02em',
        }}
      >
        Pull up
        <br />
        a chair.
        <br />
        <em>Stay a while.</em>
      </h2>
      <div className="visit-anim" style={{ marginTop: '4rem' }}>
        <a href="mailto:hello@claudewithcoffee.com" className="btn-fill" style={{ display: 'inline-block' }}>
          Reserve Your Seat
        </a>
      </div>
      <div
        className="visit-anim"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 0,
          maxWidth: '860px',
          margin: '5rem auto 0',
          border: '1px solid var(--border-c)',
        }}
      >
        {[
          { label: 'Where', val: ['Bangalore', 'Karnataka, India'] },
          { label: 'Hours', val: ['Mon – Fri', '7:00 AM – 10:00 PM', 'Sat – Sun', '9:00 AM – 8:00 PM'] },
          { label: 'Contact', val: ['hello@claudewithcoffee.com', 'claudewithcoffee.com'] },
        ].map((cell, i) => (
          <div
            key={i}
            style={{
              padding: '2.5rem 2rem',
              borderRight: i < 2 ? '1px solid var(--border-c)' : 'none',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--ff-sans)',
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--amber)',
                marginBottom: '0.9rem',
              }}
            >
              {cell.label}
            </div>
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: '1.15rem', lineHeight: 1.55, color: 'var(--parch)' }}>
              {cell.val.map((line, j) => (
                <div key={j}>{line}</div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .visit-anim > div:last-child { grid-template-columns: 1fr !important; }
          .visit-anim > div:last-child > div { border-right: none !important; border-bottom: 1px solid var(--border-c); }
          .visit-anim > div:last-child > div:last-child { border-bottom: none !important; }
        }
      `}</style>
    </section>
  );
}
