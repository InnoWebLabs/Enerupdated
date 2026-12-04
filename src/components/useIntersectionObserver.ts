import { useEffect, useRef, useState } from "react";

// Stays true once the element has been seen, so reveals play only once.
export function useIntersectionObserver<T extends HTMLElement = HTMLElement>(
  options: IntersectionObserverInit = {}
) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsIntersecting(true);
      observer.disconnect();
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
    // Options are fixed per caller; a new object each render must not re-subscribe.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, isIntersecting] as const;
}
