import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LightLeak from '../components/CinematicEffects';
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const W = parent.offsetWidth;
    const H = parent.offsetHeight;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;

    const rings = [
      { x: W * 0.55, y: H * 0.42, r: 120, w: 1.2, a: 0.22, sp: 0.0004 },
      { x: W * 0.3, y: H * 0.6, r: 80, w: 0.8, a: 0.15, sp: -0.0006 },
      { x: W * 0.7, y: H * 0.7, r: 160, w: 0.5, a: 0.1, sp: 0.0003 },
      { x: W * 0.45, y: H * 0.3, r: 60, w: 1.5, a: 0.28, sp: -0.0008 },
      { x: W * 0.2, y: H * 0.35, r: 200, w: 0.4, a: 0.07, sp: 0.0002 },
    ];
    let ang = 0;
    let mx = W / 2,
      my = H / 2;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', onMove);

    const grd = ctx.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.4, W * 0.7);
    grd.addColorStop(0, '#3B1A08');
    grd.addColorStop(0.5, '#1A0A04');
    grd.addColorStop(1, '#080503');

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      rings.forEach((ring, i) => {
        const a = ang * ring.sp * 200 + i * 1.2;
        const x = ring.x + Math.cos(a) * 15 + (mx - W / 2) * 0.02;
        const y = ring.y + Math.sin(a) * 10 + (my - H / 2) * 0.02;
        ctx.beginPath();
        ctx.arc(x, y, ring.r + Math.sin(ang * 0.5 + i) * 8, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(212,134,43,${ring.a})`;
        ctx.lineWidth = ring.w;
        ctx.stroke();
      });

      const blob = ctx.createRadialGradient(W * 0.55 + (mx - W / 2) * 0.03, H * 0.45 + (my - H / 2) * 0.03, 0, W * 0.55, H * 0.45, 180);
      blob.addColorStop(0, 'rgba(212,134,43,.18)');
      blob.addColorStop(1, 'transparent');
      ctx.fillStyle = blob;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(212,134,43,.06)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      ang++;
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('mousemove', onMove);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-left', {
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
      gsap.from('.about-right', {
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
      id="about"
      ref={sectionRef}
      className="section"
      style={{
        padding: 'clamp(5rem, 12vw, 11rem) 5vw',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '8vw',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Cinematic light leak */}
      <LightLeak position="top-left" size={60} intensity={0.08} animated color="rgba(212,134,43,0.12)" />
      <LightLeak position="bottom-right" size={50} intensity={0.06} animated color="rgba(139,58,28,0.1)" />
      <div
        style={{
          content: "'SINCE\n2024'",
          whiteSpace: 'pre',
          fontFamily: 'var(--ff-display)',
          fontSize: 'clamp(8rem, 18vw, 18rem)',
          fontWeight: 900,
          lineHeight: 1,
          color: 'var(--parch)',
          opacity: 0.025,
          position: 'absolute',
          top: '50%',
          right: '-2vw',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
          letterSpacing: '-0.03em',
        }}
      >
        {'SINCE\n2024'}
      </div>

      <div className="about-left">
        <p className="sec-kicker">Our Story</p>
        <h2
          className="sec-title"
          style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5.2rem)' }}
        >
          More than
          <br />
          a café.
          <br />
          <em>A movement.</em>
        </h2>
        <p
          style={{
            marginTop: '2rem',
            fontSize: '1.05rem',
            lineHeight: 1.9,
            color: 'var(--parch)',
            opacity: 0.6,
            fontWeight: 300,
            maxWidth: '500px',
          }}
        >
          ClaudeWithCoffee was built for one reason — Bangalore's builders deserved better. A space where you don't just get WiFi and coffee, but a seat next to Claude AI, a table next to a founder, and an afternoon that actually changes something.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 0,
            marginTop: '3.5rem',
            border: '1px solid var(--border-c)',
          }}
        >
          {[
            { num: '24', label: 'Seats' },
            { num: '∞', label: 'Ideas Possible' },
            { num: '7', label: 'Days Open' },
            { num: '1', label: 'Community' },
          ].map((s, i) => (
            <div
              key={i}
              className="stat"
              style={{
                padding: '1.8rem 2rem',
                borderRight: i % 2 === 0 ? '1px solid var(--border-c)' : 'none',
                borderBottom: i < 2 ? '1px solid var(--border-c)' : 'none',
                transition: 'background 0.3s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = 'var(--glass)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
            >
              <div
                style={{
                  fontFamily: 'var(--ff-display)',
                  fontSize: '3.2rem',
                  fontWeight: 900,
                  color: 'var(--amber)',
                  lineHeight: 1,
                }}
              >
                {s.num}
              </div>
              <div
                style={{
                  fontFamily: 'var(--ff-sans)',
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--parch)',
                  opacity: 0.4,
                  marginTop: '0.4rem',
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-right" style={{ position: 'relative', height: '580px' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, var(--rust) 44%, var(--ink) 70%)',
            border: '1px solid var(--border-c)',
            overflow: 'hidden',
          }}
        >
          <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '-3rem',
            background: 'var(--amber)',
            padding: '2rem 2.5rem',
            borderRadius: 0,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--ff-display)',
              fontSize: '2.2rem',
              fontWeight: 900,
              color: 'var(--ink)',
              lineHeight: 1,
            }}
          >
            BLR
          </div>
          <div
            style={{
              fontFamily: 'var(--ff-sans)',
              fontSize: '0.6rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--ink)',
              opacity: 0.6,
              marginTop: '0.3rem',
            }}
          >
            Bangalore · India
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about { grid-template-columns: 1fr !important; gap: 4rem !important; }
          .about-right { height: 360px !important; }
          .about-right > div:last-child { left: 0 !important; bottom: 0 !important; }
        }
      `}</style>
    </section>
  );
}
