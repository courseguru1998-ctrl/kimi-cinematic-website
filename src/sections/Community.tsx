import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const events = [
  { day: 'WED', name: 'AI Build Night — Hack with Claude', time: 'Every Wednesday · 7:00 PM', tag: 'Weekly' },
  { day: 'SAT', name: 'Founder Brunch — Share & Pitch', time: 'Bi-weekly · 10:00 AM', tag: 'Biweekly' },
  { day: 'FRI', name: 'Open Mic Dev Talks — 5-min Lightning', time: 'Monthly · 6:30 PM', tag: 'Monthly' },
];

export default function Community() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const el = canvas.parentElement;
    if (!el) return;
    canvas.width = el.offsetWidth;
    canvas.height = el.offsetHeight;
    const ctx = canvas.getContext('2d')!;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const nodes = [
      { label: 'DEV', orbit: 90, speed: 0.012, angle: 0, size: 36 },
      { label: 'UI/UX', orbit: 90, speed: 0.012, angle: 2.1, size: 32 },
      { label: 'AI', orbit: 148, speed: 0.008, angle: 0.8, size: 40 },
      { label: 'OPS', orbit: 148, speed: 0.008, angle: 2.9, size: 30 },
      { label: 'BIZ', orbit: 148, speed: 0.008, angle: 5.1, size: 34 },
      { label: 'DATA', orbit: 210, speed: 0.005, angle: 0.3, size: 38 },
      { label: 'PM', orbit: 210, speed: 0.005, angle: 2.4, size: 30 },
      { label: 'MKTG', orbit: 210, speed: 0.005, angle: 4.2, size: 32 },
      { label: 'DESIGN', orbit: 210, speed: 0.005, angle: 5.8, size: 36 },
    ];

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      [90, 148, 210].forEach((r, i) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(212,134,43,${0.12 - 0.03 * i})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.setLineDash([4, 8]);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(212,134,43,${0.06 - 0.01 * i})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
        ctx.setLineDash([]);
      });

      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 55);
      cg.addColorStop(0, 'rgba(212,134,43,.35)');
      cg.addColorStop(1, 'transparent');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, 55, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 42, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212,134,43,.5)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = 'rgba(8,5,3,.9)';
      ctx.fill();
      ctx.fillStyle = '#D4862B';
      ctx.font = 'bold 13px Syne,sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('YOU', cx, cy - 7);
      ctx.fillStyle = 'rgba(244,236,216,.3)';
      ctx.font = '7px Syne,sans-serif';
      ctx.fillText('AT THE CENTER', cx, cy + 9);

      nodes.forEach((n) => {
        n.angle += n.speed;
        const x = cx + Math.cos(n.angle) * n.orbit;
        const y = cy + Math.sin(n.angle) * n.orbit;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = 'rgba(212,134,43,.06)';
        ctx.lineWidth = 0.5;
        ctx.stroke();

        const ng = ctx.createRadialGradient(x, y, 0, x, y, n.size / 2 + 4);
        ng.addColorStop(0, 'rgba(212,134,43,.18)');
        ng.addColorStop(1, 'transparent');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(x, y, n.size / 2 + 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, n.size / 2, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(212,134,43,.4)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.fillStyle = 'rgba(8,5,3,.85)';
        ctx.fill();

        ctx.fillStyle = '#D4862B';
        ctx.font = `bold ${n.size <= 32 ? 8 : 9}px Syne,sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.label, x, y);
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.comm-left', {
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
      gsap.from('.comm-right', {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="community"
      ref={sectionRef}
      className="section"
      style={{
        padding: 'clamp(5rem, 12vw, 11rem) 5vw',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '8vw',
        alignItems: 'center',
      }}
    >
      <div className="comm-left" style={{ position: 'relative', height: '560px' }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      </div>
      <div className="comm-right">
        <p className="sec-kicker">The People</p>
        <h2 className="sec-title" style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5rem)' }}>
          Built for
          <br />
          <em>builders.</em>
        </h2>
        <blockquote
          style={{
            fontFamily: 'var(--ff-italic)',
            fontSize: 'clamp(1.3rem, 2.5vw, 2rem)',
            fontStyle: 'italic',
            lineHeight: 1.45,
            color: 'var(--parch)',
            opacity: 0.85,
            borderLeft: '2px solid var(--amber)',
            paddingLeft: '2rem',
            margin: '2.5rem 0',
          }}
        >
          "The best networks are built over coffee, not cold emails."
        </blockquote>
        <p
          style={{
            fontSize: '0.95rem',
            lineHeight: 1.85,
            color: 'var(--parch)',
            opacity: 0.5,
            fontWeight: 300,
          }}
        >
          Designers, engineers, founders, and creators — all under one roof in Bangalore. The connections you make here aren't LinkedIn requests. They're real.
        </p>
        <div
          style={{
            marginTop: '3rem',
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
            border: '1px solid var(--border-c)',
          }}
        >
          {events.map((ev, i) => (
            <div
              key={i}
              className="event"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                padding: '1.4rem 1.8rem',
                borderBottom: i < events.length - 1 ? '1px solid var(--border-c)' : 'none',
                transition: 'background 0.3s, border-color 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = 'var(--glass)';
                el.style.borderBottomColor = 'var(--amber)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = 'transparent';
                el.style.borderBottomColor = i < events.length - 1 ? 'var(--border-c)' : 'transparent';
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--ff-display)',
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: 'var(--amber)',
                  minWidth: '3.5rem',
                  lineHeight: 1,
                  textAlign: 'center',
                }}
              >
                {ev.day}
              </div>
              <div style={{ width: '1px', height: '36px', background: 'var(--border-c)', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--parch)', marginBottom: '0.2rem' }}>
                  {ev.name}
                </div>
                <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--parch)', opacity: 0.35 }}>
                  {ev.time}
                </div>
              </div>
              <div
                style={{
                  fontFamily: 'var(--ff-sans)',
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  padding: '0.3rem 0.8rem',
                  border: '1px solid var(--border-c)',
                  color: 'var(--amber)',
                  flexShrink: 0,
                }}
              >
                {ev.tag}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #community { grid-template-columns: 1fr !important; gap: 4rem !important; }
          .comm-left { height: 340px !important; }
        }
      `}</style>
    </section>
  );
}
