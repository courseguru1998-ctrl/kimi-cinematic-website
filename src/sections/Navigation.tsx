import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.from(navRef.current, {
      y: -40,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 2.2,
    });
  }, []);

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        padding: '2rem 5vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        mixBlendMode: 'normal',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(8,5,3,.85) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        className="nav-logo"
        style={{
          fontFamily: 'var(--ff-sans)',
          fontSize: '0.95rem',
          fontWeight: 800,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--parch)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        Claude<b style={{ color: 'var(--amber)' }}>With</b>Coffee
      </div>
      <ul
        className="nav-links hidden md:flex"
        style={{
          gap: '2.5rem',
          listStyle: 'none',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {[
          { label: 'Story', href: '#about' },
          { label: 'Space', href: '#experience' },
          { label: 'Community', href: '#community' },
          { label: 'Visit', href: '#visit' },
        ].map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              style={{
                fontFamily: 'var(--ff-sans)',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--parch)',
                textDecoration: 'none',
                opacity: 0.55,
                transition: 'opacity 0.25s, color 0.25s',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.opacity = '1';
                (e.target as HTMLElement).style.color = 'var(--amber)';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.opacity = '0.55';
                (e.target as HTMLElement).style.color = 'var(--parch)';
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#visit"
        className="hidden md:inline-block"
        style={{
          fontFamily: 'var(--ff-sans)',
          fontSize: '0.7rem',
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          padding: '0.65rem 1.6rem',
          border: '1px solid var(--amber)',
          color: 'var(--amber)',
          textDecoration: 'none',
          position: 'relative',
          zIndex: 1,
          transition: 'background 0.25s, color 0.25s',
          cursor: 'none',
        }}
        onMouseEnter={(e) => {
          const el = e.target as HTMLElement;
          el.style.background = 'var(--amber)';
          el.style.color = 'var(--ink)';
        }}
        onMouseLeave={(e) => {
          const el = e.target as HTMLElement;
          el.style.background = 'transparent';
          el.style.color = 'var(--amber)';
        }}
      >
        Reserve
      </a>
    </nav>
  );
}
