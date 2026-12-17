'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export function Tilt3DCard({
  children,
  className = '',
  intensity = 6,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const onMouseEnter = () => {
    if (cardRef.current) rectRef.current = cardRef.current.getBoundingClientRect();
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    const rect = rectRef.current;
    if (!el || !rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(950px) rotateX(${(-py * intensity).toFixed(
      2
    )}deg) rotateY(${(px * intensity).toFixed(2)}deg) translateY(-5px)`;
  };

  const onMouseLeave = () => {
    rectRef.current = null;
    if (cardRef.current) cardRef.current.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        transition: 'transform 0.25s var(--ease)',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}

export function FlipTiltCard({
  front,
  back,
  ariaLabel,
}: {
  front: ReactNode;
  back: ReactNode;
  ariaLabel: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const applyTransform = (rx: number, ry: number, isFlipped: boolean) => {
    if (!innerRef.current) return;
    innerRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${(
      (isFlipped ? 180 : 0) + ry
    ).toFixed(2)}deg)`;
  };

  const onMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = rectRef.current;
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    applyTransform(-py * 6, px * 6, flipped);
  };

  const onMouseLeave = () => {
    rectRef.current = null;
    applyTransform(0, 0, flipped);
  };

  const toggleFlip = () => {
    const next = !flipped;
    setFlipped(next);
    applyTransform(0, 0, next);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-pressed={flipped}
      onClick={toggleFlip}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      }}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        perspective: '1100px',
        cursor: 'pointer',
        height: '100%',
      }}
    >
      <div
        ref={innerRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: '370px',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.55s var(--ease)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          willChange: 'transform',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          {front}
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {back}
        </div>
      </div>
    </div>
  );
}

export function ShimmerImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: 'var(--ink-soft)' }}>
      {!loaded && <div className="shimmer-box" aria-hidden="true" style={{ position: 'absolute', inset: 0 }} />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        decoding="async"
        className={className}
        onLoad={() => setLoaded(true)}
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.3s var(--ease)',
        }}
      />
    </div>
  );
}
