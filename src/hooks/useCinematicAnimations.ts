import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Kinetic text animation hook
 * Splits text into characters and animates them with cinematic timing
 */
export function useKineticText(
  trigger: React.RefObject<HTMLElement>,
  options: {
    stagger?: number;        // Delay between characters (default: 0.03)
    duration?: number;       // Animation duration (default: 0.8)
    delay?: number;          // Initial delay (default: 0)
    direction?: 'up' | 'down' | 'left' | 'right' | 'random';
    blur?: boolean;          // Apply blur during animation (default: true)
    rotateX?: boolean;       // 3D rotation effect (default: true)
    ease?: string;          // GSAP easing (default: 'power4.out')
    mode?: 'sequential' | 'wave' | 'random' | 'cascade';
  } = {}
) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const elementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const {
      stagger = 0.03,
      duration = 0.8,
      delay = 0,
      direction = 'up',
      blur = true,
      rotateX = true,
      ease = 'power4.out',
      mode = 'sequential',
    } = options;

    const parent = trigger.current;
    if (!parent) return;

    // Get all kinetic-text elements
    const textElements = parent.querySelectorAll('.kinetic-text');
    elementsRef.current = Array.from(textElements) as HTMLElement[];

    elementsRef.current.forEach((el) => {
      const text = el.textContent || '';
      const chars = text.split('').map((char) => {
        const span = document.createElement('span');
        span.className = 'kinetic-char';
        span.textContent = char === ' ' ? ' ' : char;
        span.style.display = 'inline-block';
        span.style.opacity = '0';
        if (blur) span.style.filter = 'blur(10px)';
        if (rotateX) {
          span.style.transformOrigin = 'center bottom';
          span.style.transformStyle = 'preserve-3d';
        }
        return span;
      });

      // Clear and append
      el.innerHTML = '';
      chars.forEach((c) => el.appendChild(c));
    });

    // Get all character spans
    const allChars = parent.querySelectorAll('.kinetic-char');
    if (allChars.length === 0) return;

    // Set initial states
    gsap.set(allChars, { opacity: 0, y: 0, x: 0, rotateX: -90, filter: 'blur(10px)' });

    // Create timeline
    const tl = gsap.timeline({ delay });

    // Direction offsets
    const getOffset = (i: number, total: number) => {
      const amount = 80;
      switch (direction) {
        case 'up': return { y: amount, x: 0 };
        case 'down': return { y: -amount, x: 0 };
        case 'left': return { x: amount, y: 0 };
        case 'right': return { x: -amount, y: 0 };
        case 'random':
          return {
            x: (Math.random() - 0.5) * amount * 2,
            y: (Math.random() - 0.5) * amount * 2,
          };
        default: return { y: amount, x: 0 };
      }
    };

    // Apply stagger based on mode
    if (mode === 'wave') {
      // Wave effect - center first, then outward
      const chars = Array.from(allChars);
      const mid = Math.floor(chars.length / 2);
      chars.forEach((char, i) => {
        const dist = Math.abs(i - mid);
        const offset = getOffset(i, allChars.length);
        tl.to(char, {
          opacity: 1,
          y: offset.y,
          x: offset.x,
          rotateX: 0,
          filter: 'blur(0px)',
          duration,
          ease,
        }, delay + dist * stagger);
      });
    } else if (mode === 'cascade') {
      // Cascade - like falling letters
      allChars.forEach((char, i) => {
        const offset = getOffset(i, allChars.length);
        tl.to(char, {
          opacity: 1,
          y: offset.y + 100,
          x: offset.x,
          rotateX: 0,
          filter: 'blur(0px)',
          duration,
          ease: 'elastic.out(1, 0.5)',
        }, i * stagger);
      });
    } else if (mode === 'random') {
      // Random order
      const chars = Array.from(allChars);
      const indices = chars.map((_, i) => i);
      const shuffled = indices.sort(() => Math.random() - 0.5);
      shuffled.forEach((originalIdx, i) => {
        const char = chars[originalIdx];
        const offset = getOffset(originalIdx, chars.length);
        tl.to(char, {
          opacity: 1,
          y: offset.y,
          x: offset.x,
          rotateX: 0,
          filter: 'blur(0px)',
          duration,
          ease,
        }, i * stagger * 2);
      });
    } else {
      // Sequential (default)
      allChars.forEach((char, i) => {
        const offset = getOffset(i, allChars.length);
        tl.to(char, {
          opacity: 1,
          y: offset.y,
          x: offset.x,
          rotateX: 0,
          filter: 'blur(0px)',
          duration,
          ease,
        }, i * stagger);
      });
    }

    timelineRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  return {
    play: () => timelineRef.current?.play(),
    pause: () => timelineRef.current?.pause(),
    restart: () => timelineRef.current?.restart(),
    reverse: () => timelineRef.current?.reverse(),
  };
}

/**
 * Splits text into words for line-by-line animation
 */
export function useLineReveal(
  trigger: React.RefObject<HTMLElement>,
  options: {
    stagger?: number;
    duration?: number;
    delay?: number;
    direction?: 'up' | 'down';
    ease?: string;
  } = {}
) {
  useEffect(() => {
    const {
      stagger = 0.15,
      duration = 1,
      delay = 0,
      direction = 'up',
      ease = 'power3.out',
    } = options;

    const parent = trigger.current;
    if (!parent) return;

    const lines = parent.querySelectorAll('.kinetic-line');
    if (lines.length === 0) return;

    gsap.set(lines, { opacity: 0, y: direction === 'up' ? 60 : -60 });
    gsap.to(lines, {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      delay,
      ease,
    });
  }, []);
}

/**
 * Wipe reveal animation for sections
 */
export function useWipeReveal(
  trigger: React.RefObject<HTMLElement>,
  options: {
    direction?: 'left' | 'right' | 'up' | 'down';
    duration?: number;
    delay?: number;
  } = {}
) {
  useEffect(() => {
    const {
      direction = 'left',
      duration = 1.2,
      delay = 0,
    } = options;

    const parent = trigger.current;
    if (!parent) return;

    const clipPaths: Record<string, string> = {
      left: 'inset(0 100% 0 0)',
      right: 'inset(0 0 0 100%)',
      up: 'inset(100% 0 0 0)',
      down: 'inset(0 0 100% 0)',
    };

    gsap.fromTo(parent,
      { clipPath: clipPaths[direction], opacity: 0.8 },
      {
        clipPath: 'inset(0 0 0 0)',
        opacity: 1,
        duration,
        delay,
        ease: 'power4.inOut',
      }
    );
  }, []);
}

/**
 * Glitch text effect for dramatic moments
 */
export function useGlitchEffect(elementRef: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const tl = gsap.timeline();

    const randomChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';

    const originalText = el.textContent || '';

    // Glitch animation sequence
    tl
      .set(el, { color: 'var(--parch)' })
      .to(el, {
        duration: 0.05,
        x: -5,
        ease: 'none',
        onComplete: () => {
          if (el.textContent) {
            el.textContent = Array.from({ length: 8 }, () =>
              randomChars[Math.floor(Math.random() * randomChars.length)]
            ).join('');
          }
        },
      })
      .set(el, { color: '#00f0ff' })
      .to(el, { x: 5, duration: 0.05, onComplete: () => { el.textContent = originalText; } })
      .set(el, { color: 'var(--amber)' })
      .to(el, { x: -3, duration: 0.05, onComplete: () => { el.textContent = originalText; } })
      .set(el, { color: 'var(--parch)' })
      .to(el, { x: 0, duration: 0.05, onComplete: () => { el.textContent = originalText; } })
      .to(el, { scale: 1.05, duration: 0.1, yoyo: true, repeat: 1 });

    return () => tl.kill();
  }, []);
}