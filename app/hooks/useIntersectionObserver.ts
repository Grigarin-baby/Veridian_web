'use client';

import { useState, useEffect, useRef, RefObject } from 'react';

interface UseIntersectionObserverProps {
  threshold?: number;
  rootMargin?: string;
  freezeOnceVisible?: boolean;
}

export function useIntersectionObserver({
  threshold = 0.3,
  rootMargin = '0px 0px -100px 0px',
  freezeOnceVisible = false,
}: UseIntersectionObserverProps = {}): [RefObject<HTMLElement>, boolean] {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isElementVisible = entry.isIntersecting;
        setIsVisible(isElementVisible);

        if (freezeOnceVisible && isElementVisible) {
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    // Mobile fallback: Force visibility on small screens
    const fallbackTimer = setTimeout(() => {
      if (window.innerWidth <= 768) {
        setIsVisible(true);
      }
    }, 1000);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [threshold, rootMargin, freezeOnceVisible]);

  return [elementRef, isVisible];
}
