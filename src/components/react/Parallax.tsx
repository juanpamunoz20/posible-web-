import { useEffect, useRef } from 'react';

interface Props {
  src: string;
  alt?: string;
  speed?: number;
  className?: string;
}

export default function Parallax({ src, alt = '', speed = 0.2, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed;
        const img = el.querySelector('img');
        if (img) img.style.transform = `translate3d(0, ${offset}px, 0) scale(1.15)`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ contain: 'paint' }}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover will-change-transform" loading="lazy" />
    </div>
  );
}
