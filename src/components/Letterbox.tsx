import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface LetterboxProps {
  showOnLoad?: boolean;
  intensity?: 'subtle' | 'standard' | 'dramatic';
}

export default function Letterbox({ showOnLoad = true, intensity = 'standard' }: LetterboxProps) {
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heights = {
      subtle: '4vh',
      standard: '8vh',
      dramatic: '12vh',
    };

    const height = heights[intensity];

    if (topRef.current && bottomRef.current) {
      if (showOnLoad) {
        // Animate in on load - start from target height (not from 100vh)
        gsap.set([topRef.current, bottomRef.current], { height });
        gsap.from([topRef.current, bottomRef.current], {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.3,
        });
      } else {
        gsap.set([topRef.current, bottomRef.current], { height });
      }
    }
  }, [showOnLoad, intensity]);

  return null;
}

// Hook for programmatic letterbox control
export function useLetterbox() {
  const show = (height = '8vh', duration = 0.8) => {
    const top = document.querySelector('.letterbox-top-bar') as HTMLElement;
    const bottom = document.querySelector('.letterbox-bottom-bar') as HTMLElement;
    if (top && bottom) {
      gsap.to([top, bottom], { height, duration, ease: 'power4.out' });
    }
  };

  const hide = (duration = 0.5) => {
    const top = document.querySelector('.letterbox-top-bar') as HTMLElement;
    const bottom = document.querySelector('.letterbox-bottom-bar') as HTMLElement;
    if (top && bottom) {
      gsap.to([top, bottom], { height: 0, duration, ease: 'power4.in' });
    }
  };

  const pulse = () => {
    const top = document.querySelector('.letterbox-top-bar') as HTMLElement;
    const bottom = document.querySelector('.letterbox-bottom-bar') as HTMLElement;
    if (top && bottom) {
      gsap.to([top, bottom], {
        height: '12vh',
        duration: 0.15,
        yoyo: true,
        repeat: 1,
        ease: 'power4.inOut',
      });
    }
  };

  return { show, hide, pulse };
}