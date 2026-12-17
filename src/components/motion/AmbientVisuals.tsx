'use client';

import { useEffect, useRef } from 'react';

export function ParticleConstellation({ count = 18 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let lastTime = 0;

    const particles = Array.from({ length: count }).map(() => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045,
      r: 1.1 + Math.random() * 1.2,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      // Cap canvas redraw at ~30fps so main UI scrolling stays effortlessly at 60/120fps
      if (now - lastTime < 32) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;

        const px = p.x * width;
        const py = p.y * height;

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(184, 147, 90, 0.45)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const qx = q.x * width;
          const qy = q.y * height;
          const dist = Math.hypot(px - qx, py - qy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.strokeStyle = `rgba(184, 147, 90, ${(1 - dist / 120) * 0.18})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId) {
          rafId = window.requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(canvas);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}

export function AnimatedToothSvg() {
  return (
    <svg
      viewBox="0 0 120 120"
      width="84"
      height="84"
      fill="none"
      aria-hidden="true"
      className="anim-float"
      style={{ opacity: 0.85 }}
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke="rgba(184, 147, 90, 0.35)"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 60 60"
          to="360 60 60"
          dur="24s"
          repeatCount="indefinite"
        />
      </circle>
      <path
        d="M36 45 C36 33 46 28 53 33 C57 36 63 36 67 33 C74 28 84 33 84 45 C84 56 79 68 74 84 C72 90 66 89 64 81 L61 68 C60 65 60 65 59 68 L56 81 C54 89 48 90 46 84 C41 68 36 56 36 45 Z"
        stroke="#B8935A"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="240"
        strokeDashoffset="240"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="240;0;0;240"
          keyTimes="0;0.35;0.85;1"
          dur="6s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M44 48 Q60 56 76 48"
        stroke="#F5EFE6"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
