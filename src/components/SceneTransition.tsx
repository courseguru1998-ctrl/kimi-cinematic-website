import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SceneTransitionProps {
  type?: 'fade' | 'wipe' | 'iris' | 'cut' | 'slide';
  direction?: 'left' | 'right' | 'up' | 'down';
  duration?: number;
  color?: string;
  onMidpoint?: () => void;
}

export default function SceneTransition({
  type = 'fade',
  direction = 'left',
  duration = 0.8,
  color = '#000',
  onMidpoint,
}: SceneTransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    // Animation based on type
    switch (type) {
      case 'fade':
        gsap.to(overlay, {
          opacity: 1,
          duration,
          ease: 'power2.inOut',
          onComplete: () => {
            onMidpoint?.();
            gsap.to(overlay, {
              opacity: 0,
              duration,
              delay: 0.1,
              ease: 'power2.inOut',
            });
          },
        });
        break;

      case 'wipe': {
        const getClipPath = (isOut: boolean) => {
          const start = isOut ? '0 0 0 0' : direction === 'left' ? '0 100% 0 0' : '0 0 0 100%';
          const end = isOut ? '0 100% 0 0' : '0 0 0 0';
          return isOut ? end : start;
        };
        gsap.set(overlay, { clipPath: getClipPath(false), opacity: 1 });
        gsap.to(overlay, {
          clipPath: 'inset(0 0 0 0)',
          duration,
          ease: 'power4.inOut',
          onComplete: () => {
            onMidpoint?.();
            gsap.to(overlay, {
              clipPath: `inset(0 ${direction === 'left' ? '0%' : '0%'} 0 ${direction === 'left' ? '100%' : '0%'})`,
              duration,
              delay: 0.1,
              ease: 'power4.inOut',
              onComplete: () => gsap.set(overlay, { opacity: 0 }),
            });
          },
        });
        break;
      }

      case 'iris':
        gsap.fromTo(overlay,
          { clipPath: 'circle(0% at 50% 50%)', opacity: 1 },
          {
            clipPath: 'circle(150% at 50% 50%)',
            duration,
            ease: 'power4.inOut',
            onComplete: () => {
              onMidpoint?.();
              gsap.to(overlay, {
                clipPath: 'circle(0% at 50% 50%)',
                duration,
                delay: 0.1,
                ease: 'power4.inOut',
              });
            },
          }
        );
        break;

      case 'slide':
        const xPos = direction === 'left' ? '-100%' : direction === 'right' ? '100%' : '0%';
        const yPos = direction === 'up' ? '100%' : direction === 'down' ? '-100%' : '0%';
        gsap.set(overlay, { x: xPos, y: yPos, opacity: 1 });
        gsap.to(overlay, {
          x: '0%',
          y: '0%',
          duration,
          ease: 'power4.out',
          onComplete: () => {
            onMidpoint?.();
            gsap.to(overlay, {
              x: direction === 'left' ? '100%' : direction === 'right' ? '-100%' : '0%',
              y: direction === 'up' ? '-100%' : direction === 'down' ? '100%' : '0%',
              duration,
              delay: 0.1,
              ease: 'power4.in',
            });
          },
        });
        break;

      case 'cut':
      default:
        gsap.set(overlay, { opacity: 1 });
        onMidpoint?.();
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.2,
          delay: 0.1,
        });
        break;
    }
  }, [type, direction, duration, onMidpoint]);

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'fixed',
        inset: 0,
        background: color,
        zIndex: 9997,
        pointerEvents: 'none',
        opacity: 0,
      }}
    />
  );
}

// Hook for programmatic scene transitions
export function useSceneTransition() {
  const trigger = (options: Omit<SceneTransitionProps, 'onMidpoint'> & { onMidpoint?: () => void }) => {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: ${options.color || '#000'};
      z-index: 9997;
      pointer-events: none;
    `;
    document.body.appendChild(overlay);

    const overlayEl = overlay as HTMLDivElement;

    // Animation based on type
    gsap.to(overlayEl, {
      opacity: 1,
      duration: options.duration || 0.8,
      ease: 'power2.inOut',
      onComplete: () => {
        options.onMidpoint?.();
        gsap.to(overlayEl, {
          opacity: 0,
          duration: options.duration || 0.8,
          delay: 0.1,
          ease: 'power2.inOut',
          onComplete: () => overlay.remove(),
        });
      },
    });
  };

  const flash = (color = '#fff', duration = 0.1) => {
    const flash = document.createElement('div');
    flash.style.cssText = `
      position: fixed;
      inset: 0;
      background: ${color};
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
    `;
    document.body.appendChild(flash);

    gsap.fromTo(flash,
      { opacity: 0.8 },
      {
        opacity: 0,
        duration,
        onComplete: () => flash.remove(),
      }
    );
  };

  const shake = (intensity = 5, duration = 0.3) => {
    const mainEl = document.querySelector('main') || document.body;
    gsap.to(mainEl, {
      x: `random(-${intensity}, ${intensity}, 5)`,
      y: `random(-${intensity}, ${intensity}, 5)`,
      duration,
      ease: 'power2.out',
      onComplete: () => gsap.set(mainEl, { x: 0, y: 0 }),
    });
  };

  return { trigger, flash, shake };
}