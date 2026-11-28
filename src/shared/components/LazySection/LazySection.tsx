import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

export interface LazySectionProps {
  children: ReactNode;
  minHeight?: string;
}

/**
 * Defers mounting off-screen sections until they approach the viewport
 * (or during browser idle time), preventing main-thread spikes on page reveal.
 */
export function LazySection({ children, minHeight = "240px" }: LazySectionProps) {
  const [shouldRender, setShouldRender] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldRender) return;
    const node = hostRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" },
    );

    observer.observe(node);

    // Also warm up during browser idle time so anchor links (#work, #contact) work smoothly
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let fallbackTimer: number | undefined;

    if (win.requestIdleCallback) {
      idleId = win.requestIdleCallback(() => setShouldRender(true), { timeout: 1200 });
    } else {
      fallbackTimer = window.setTimeout(() => setShouldRender(true), 600);
    }

    return () => {
      observer.disconnect();
      if (idleId !== undefined && win.cancelIdleCallback) win.cancelIdleCallback(idleId);
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, [shouldRender]);

  return (
    <div
      ref={hostRef}
      style={
        shouldRender
          ? { contentVisibility: "auto", containIntrinsicSize: `auto ${minHeight}` }
          : { minHeight }
      }
    >
      {shouldRender ? <Suspense fallback={null}>{children}</Suspense> : null}
    </div>
  );
}
