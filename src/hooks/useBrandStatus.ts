import { useEffect, useRef, useState } from 'react';

export interface StoreStatus {
  isOpen: boolean;
  label: string;
}

export function getStoreStatusSaoPaulo(now: Date = new Date()): StoreStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '0';
    const hour = Number.parseInt(hourPart, 10) % 24;
    const isOpen = hour >= 18 && hour < 23;

    return {
      isOpen,
      label: isOpen
        ? 'Aberto agora • 18h às 23h'
        : 'Fechado agora • Abre às 18h',
    };
  } catch {
    return {
      isOpen: false,
      label: 'Todos os dias • 18h às 23h',
    };
  }
}

export function useStoreStatus(): StoreStatus {
  const [status, setStatus] = useState<StoreStatus>(() =>
    getStoreStatusSaoPaulo()
  );

  useEffect(() => {
    const update = () => setStatus(getStoreStatusSaoPaulo());
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return status;
}

export function useReadingProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const calculate = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, scrollTop / docHeight));
      setProgress(ratio);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        calculate();
        rafId = 0;
      });
    };

    calculate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return progress;
}

export function useScrollReveal<T extends HTMLElement>(delayMs = 0) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (delayMs > 0) {
              window.setTimeout(() => setIsVisible(true), delayMs);
            } else {
              setIsVisible(true);
            }
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delayMs]);

  return { ref, isVisible };
}
