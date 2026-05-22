import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface LightLeakProps {
  color?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  intensity?: number;
  size?: number;
  animated?: boolean;
}

export default function LightLeak({
  color = 'rgba(212,134,43,0.15)',
  position = 'top-left',
  intensity = 0.15,
  size = 50,
  animated = true,
}: LightLeakProps) {
  const leakRef = useRef<HTMLDivElement>(null);

  const positions = {
    'top-left': { top: '-10%', left: '-10%' },
    'top-right': { top: '-10%', right: '-10%' },
    'bottom-left': { bottom: '-10%', left: '-10%' },
    'bottom-right': { bottom: '-10%', right: '-10%' },
    'center': { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
  };

  useEffect(() => {
    if (!animated || !leakRef.current) return;

    const tl = gsap.timeline({ repeat: -1, yoyo: true });

    tl.fromTo(leakRef.current,
      {
        x: 0,
        y: 0,
        scale: 1,
        opacity: intensity,
      },
      {
        x: () => (Math.random() - 0.5) * 40,
        y: () => (Math.random() - 0.5) * 40,
        scale: () => 1 + Math.random() * 0.3,
        opacity: () => intensity * (0.5 + Math.random() * 0.5),
        duration: () => 4 + Math.random() * 4,
        ease: 'sine.inOut',
      }
    );
  }, [animated, intensity]);

  return (
    <div
      ref={leakRef}
      style={{
        position: 'absolute',
        width: `${size}vw`,
        height: `${size}vw`,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        pointerEvents: 'none',
        zIndex: 1,
        ...positions[position],
        mixBlendMode: 'screen',
      }}
    />
  );
}

// Ambient particle system for cinematic atmosphere
export function AmbientParticles({
  count = 30,
  color = 'rgba(212,134,43,0.3)',
  size = 2,
}: {
  count?: number;
  color?: string;
  size?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const particles: HTMLDivElement[] = [];

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        pointer-events: none;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.5 + 0.1};
      `;
      containerRef.current.appendChild(particle);
      particles.push(particle);

      // Animate each particle
      gsap.to(particle, {
        y: `random(-100, 100)`,
        x: `random(-50, 50)`,
        opacity: `random(0, 0.5)`,
        duration: `random(5, 10)`,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 5,
      });
    }

    return () => {
      particles.forEach((p) => p.remove());
    };
  }, [count, color, size]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}

// Film burn effect overlay
export function FilmBurnOverlay() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current) return;

    const burnColors = [
      'rgba(255,100,50,0.03)',
      'rgba(212,134,43,0.02)',
      'rgba(255,200,100,0.02)',
    ];

    let frame = 0;
    const animate = () => {
      frame++;
      if (overlayRef.current) {
        const idx = Math.floor(frame / 60) % burnColors.length;
        overlayRef.current.style.background = `linear-gradient(
          ${Math.random() * 360}deg,
          transparent 40%,
          ${burnColors[idx]} 50%,
          transparent 60%
        )`;
        overlayRef.current.style.opacity = `${0.3 + Math.random() * 0.3}`;
      }
      requestAnimationFrame(animate);
    };

    const interval = setInterval(animate, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2,
        mixBlendMode: 'overlay',
        opacity: 0.5,
      }}
    />
  );
}

// Cinematic focus puller (rack focus effect)
export function FocusPuller({
  fromDistance = 100,
  toDistance = 0,
  duration = 2,
  onComplete,
}: {
  fromDistance?: number;
  toDistance?: number;
  duration?: number;
  onComplete?: () => void;
}) {
  useEffect(() => {
    // Simulate focus pull with CSS blur/transform
    const elements = document.querySelectorAll('.depth-layer');
    gsap.fromTo(elements,
      {
        filter: `blur(${fromDistance / 10}px)`,
        scale: 1 + fromDistance / 1000,
      },
      {
        filter: `blur(${toDistance / 10}px)`,
        scale: 1 + toDistance / 1000,
        duration,
        ease: 'power2.inOut',
        onComplete,
      }
    );
  }, [fromDistance, toDistance, duration, onComplete]);
}