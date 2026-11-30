"use client";

import { useEffect, useRef, type ReactNode } from "react";

type FlowTitleProps = {
  className?: string;
  children: ReactNode;
};

export default function FlowTitle({
  className = "",
  children,
}: FlowTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) el.setAttribute("data-active", "");
        else el.removeAttribute("data-active");
      },
      { rootMargin: "-5% 0px -5% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <h3 ref={ref} className={`flow-title ${className}`.trim()}>
      {children}
    </h3>
  );
}
