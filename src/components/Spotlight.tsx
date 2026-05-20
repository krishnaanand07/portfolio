'use client';

import { useEffect, useRef } from 'react';

export default function Spotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        // Use requestAnimationFrame for smooth performance
        requestAnimationFrame(() => {
          if (spotlightRef.current) {
            spotlightRef.current.style.left = `${e.clientX}px`;
            spotlightRef.current.style.top = `${e.clientY}px`;
          }
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="fixed w-[800px] h-[800px] bg-[radial-gradient(circle,var(--color-accent-glow)_0%,transparent_70%)] rounded-full z-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-60 mix-blend-multiply dark:mix-blend-screen"
    />
  );
}
