import { useEffect, useRef } from 'react';

interface TrailDot {
  x: number;
  y: number;
  opacity: number;
  scale: number;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const pos = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });
  const lastPos = useRef({ x: 0, y: 0 });
  const trailHistory = useRef<TrailDot[]>([]);
  const isHovering = useRef(false);
  const cursorState = useRef<'default' | 'hover' | 'click' | 'drag'>('default');

  const TRAIL_COUNT = 6;

  useEffect(() => {
    // Initialize trail history
    for (let i = 0; i < 30; i++) {
      trailHistory.current.push({ x: window.innerWidth / 2, y: window.innerHeight / 2, opacity: 0, scale: 1 });
    }

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - pos.current.x;
      const dy = e.clientY - pos.current.y;
      vel.current.x = dx;
      vel.current.y = dy;

      pos.current.x = e.clientX;
      pos.current.y = e.clientY;

      // Update trail history
      trailHistory.current.unshift({ x: e.clientX, y: e.clientY, opacity: 1, scale: 1 });
      trailHistory.current.pop();

      // Update cursor position
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };

    const onDown = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = 'translate(-50%, -50%) scale(0.7)';
        cursorRef.current.style.background = 'var(--gold)';
      }
    };

    const onUp = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorRef.current.style.background = 'var(--amber)';
      }
    };

    const onEnterLink = () => {
      isHovering.current = true;
      if (cursorRef.current) {
        cursorRef.current.style.width = '60px';
        cursorRef.current.style.height = '60px';
        cursorRef.current.style.background = 'transparent';
        cursorRef.current.style.border = '2px solid var(--amber)';
        cursorRef.current.style.mixBlendMode = 'difference';
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = '0';
      }
    };

    const onLeaveLink = () => {
      isHovering.current = false;
      if (cursorRef.current) {
        cursorRef.current.style.width = '12px';
        cursorRef.current.style.height = '12px';
        cursorRef.current.style.background = 'var(--amber)';
        cursorRef.current.style.border = 'none';
        cursorRef.current.style.mixBlendMode = 'normal';
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
      }
    };

    // Attach to interactive elements
    const attachListeners = () => {
      const els = document.querySelectorAll('a, button, [data-cursor="hover"], .exp-card, .event, .stat, .founders-card');
      els.forEach((el) => {
        el.addEventListener('mouseenter', onEnterLink);
        el.addEventListener('mouseleave', onLeaveLink);
      });
    };
    attachListeners();

    // RAF for smooth trail animation
    let raf: number;
    let frameCount = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      frameCount++;

      // Update trail dots every other frame for performance
      if (frameCount % 2 === 0) {
        trailRefs.current.forEach((trail, i) => {
          if (!trail) return;
          const idx = Math.min(Math.floor(frameCount / 2) + i * 4, trailHistory.current.length - 1);
          const point = trailHistory.current[idx] || trailHistory.current[trailHistory.current.length - 1];
          if (point) {
            trail.style.left = `${point.x}px`;
            trail.style.top = `${point.y}px`;
            trail.style.opacity = `${Math.max(0, 0.5 - i * 0.08)}`;
            trail.style.transform = `translate(-50%, -50%) scale(${Math.max(0.3, 1 - i * 0.12)})`;

            // Add velocity-based skew
            const skewX = vel.current.x * 0.02 * (1 - i * 0.15);
            const skewY = vel.current.y * 0.02 * (1 - i * 0.15);
            trail.style.setProperty('--skew-x', `${skewX}deg`);
            trail.style.setProperty('--skew-y', `${skewY}deg`);
          }
        });
      }

      // Decay velocity
      vel.current.x *= 0.92;
      vel.current.y *= 0.92;
    };
    animate();

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    // Re-attach on DOM changes
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          width: '6px',
          height: '6px',
          background: 'var(--amber)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'difference',
          transition: 'opacity 0.3s',
        }}
      />

      {/* Main cursor ring */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          width: '12px',
          height: '12px',
          background: 'var(--amber)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.25s cubic-bezier(0.4, 0, 0, 1), height 0.25s cubic-bezier(0.4, 0, 0, 1), background 0.2s, border 0.2s, transform 0.15s',
        }}
      />

      {/* Trail dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) trailRefs.current[i] = el;
          }}
          style={{
            position: 'fixed',
            width: `${8 - i}px`,
            height: `${8 - i}px`,
            background: 'var(--amber)',
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: 99997 - i,
            transform: 'translate(-50%, -50%)',
            mixBlendMode: 'screen',
            opacity: 0.5 - i * 0.08,
          }}
        />
      ))}

      {/* Magnetic field indicator (shows on hover) */}
      <div
        id="magnetic-indicator"
        style={{
          position: 'fixed',
          width: '120px',
          height: '120px',
          border: '1px solid rgba(212,134,43,0.2)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99996,
          transform: 'translate(-50%, -50%)',
          opacity: 0,
          transition: 'opacity 0.3s',
        }}
      />
    </>
  );
}