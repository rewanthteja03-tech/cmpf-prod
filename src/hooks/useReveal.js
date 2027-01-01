import { useEffect, useRef, useState } from 'react';

export function useReveal(options = { threshold: 0.14 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(node);
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
  }, [options.threshold]);

  return { ref, isVisible };
}

export function useScrollRevealList(containerRef) {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll('[data-reveal]'));
    if (!nodes.length) return;

    const showAll = () => {
      nodes.forEach((node) => node.classList.add('is-revealed'));
    };

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      showAll();
      return;
    }

    const timers = [];
    const revealNode = (node) => {
      const delay = Number(node.getAttribute('data-reveal-delay') || 0);
      if (delay > 0) {
        const timer = setTimeout(() => node.classList.add('is-revealed'), delay);
        timers.push(timer);
      } else {
        node.classList.add('is-revealed');
      }
    };

    const viewportH = window.innerHeight || 800;
    const pending = [];
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < viewportH * 0.92) {
        revealNode(node);
      } else {
        pending.push(node);
      }
    });

    if (!pending.length) {
      return () => timers.forEach(clearTimeout);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealNode(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }
    );

    pending.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [containerRef]);
}

export function useCountUp(target, isVisible, duration = 1100) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    let frameId;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, isVisible, duration]);

  return count;
}

export function useScrollState() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min((y / maxScroll) * 100, 100) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { scrolled, progress };
}
