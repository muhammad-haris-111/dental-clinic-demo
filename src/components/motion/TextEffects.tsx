'use client';

import { useEffect, useRef, useState } from 'react';

export function TypewriterText({
  phrases,
  speed = 46,
  pause = 2600,
}: {
  phrases: string[];
  speed?: number;
  pause?: number;
}) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || phrases.length === 0) return;

    const current = phrases[phraseIdx];
    let timer: number;

    if (!deleting && charCount < current.length) {
      timer = window.setTimeout(() => setCharCount((c) => c + 1), speed);
    } else if (!deleting && charCount === current.length) {
      timer = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charCount > 0) {
      timer = window.setTimeout(() => setCharCount((c) => c - 1), Math.max(22, speed / 2));
    } else {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, pause, phraseIdx, phrases, speed]);

  const text = phrases[phraseIdx]?.slice(0, charCount) ?? '';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
      <span>{text}</span>
      <span
        aria-hidden="true"
        style={{
          display: 'inline-block',
          width: '2px',
          height: '1em',
          background: 'var(--signal)',
          animation: 'pulseBreath 1s steps(2, start) infinite',
        }}
      />
    </span>
  );
}

export function WordRotator({
  words,
  interval = 2800,
  className = '',
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'in' | 'out'>('in');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || words.length <= 1) return;

    const id = window.setInterval(() => {
      setPhase('out');
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setPhase('in');
      }, 260);
    }, interval);

    return () => window.clearInterval(id);
  }, [interval, words.length]);

  return (
    <span
      className={className}
      style={{
        display: 'inline-block',
        transition: 'transform 0.32s var(--ease), opacity 0.28s var(--ease)',
        transform: phase === 'out' ? 'rotateX(65deg) translateY(-6px)' : 'rotateX(0deg) translateY(0)',
        opacity: phase === 'out' ? 0 : 1,
        transformOrigin: '50% 60%',
      }}
    >
      {words[index]}
    </span>
  );
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function ScrambleText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  const elRef = useRef<HTMLSpanElement>(null);
  const hasPlayed = useRef(false);

  const triggerScramble = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const total = Math.max(12, text.length * 2);
    const id = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / total) * text.length);
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '_' || char === '·') return char;
          if (idx < revealed) return text[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      setDisplay(next);

      if (frame >= total) {
        setDisplay(text);
        window.clearInterval(id);
      }
    }, 28);
  };

  useEffect(() => {
    const node = elRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasPlayed.current) {
          hasPlayed.current = true;
          triggerScramble();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [text]);

  return (
    <span ref={elRef} onMouseEnter={triggerScramble}>
      {display}
    </span>
  );
}

export function TextMarquee({ items }: { items: string[] }) {
  return (
    <div className="marquee-strip" aria-label="Dental Surgeons specialties ticker">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
            {items.map((item) => (
              <span key={`${dup}-${item}`} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
