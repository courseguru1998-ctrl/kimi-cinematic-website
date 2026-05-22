import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const container = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(container.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete,
        });
      },
    });

    tl.to(
      {},
      {
        duration: 1.8,
        ease: 'power2.inOut',
        onUpdate: function () {
          const p = Math.round(this.progress() * 100);
          setProgress(p);
          if (progressRef.current) {
            progressRef.current.style.width = `${p}%`;
          }
        },
      }
    );
  }, [onComplete]);

  return (
    <div
      ref={container}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: 'var(--ink)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--ff-sans)',
          fontSize: '0.85rem',
          fontWeight: 800,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--parch)',
        }}
      >
        Claude<b style={{ color: 'var(--amber)' }}>With</b>Coffee
      </div>
      <div
        style={{
          width: '160px',
          height: '1px',
          background: 'rgba(212,134,43,0.2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          ref={progressRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: '0%',
            background: 'var(--amber)',
          }}
        />
      </div>
      <div
        style={{
          fontFamily: 'var(--ff-sans)',
          fontSize: '0.6rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--parch)',
          opacity: 0.35,
        }}
      >
        {progress}%
      </div>
    </div>
  );
}
