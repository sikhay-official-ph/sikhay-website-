import { useEffect, useRef, useState, type ReactNode } from "react";

export function useInViewOnce(threshold = 0.14) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function LoomReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useInViewOnce(0.12);

  return (
    <div
      ref={ref}
      className={`loom-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/**
 * Curtain-mask image reveal with zero-broken-image CSS fallback.
 */
export function CurtainImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  parallaxOffset = 0,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallaxOffset?: number;
  fallbackTitle: string;
}) {
  const { ref, visible } = useInViewOnce(0.12);
  const [errored, setErrored] = useState(false);

  return (
    <div
      ref={ref}
      className={`curtain-frame bg-[#1E1714] ${visible ? "is-visible" : ""} ${className}`}
    >
      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B1917] via-[#1B1412] to-[#120E0D] p-8 text-center text-[#F7F3EC]">
          <span className="font-serif text-lg tracking-[0.2em] text-[#D4B474]">
            SIKHAY
          </span>
          <p className="mt-2 max-w-xs font-serif text-xl italic text-[#F7F3EC]/85">
            {fallbackTitle}
          </p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          style={
            parallaxOffset !== 0
              ? { transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.08)` }
              : undefined
          }
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
