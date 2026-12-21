"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function Header({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    ref.current?.dispatchEvent(new CustomEvent("portfolio:navigation", {
      bubbles: true,
      detail: controller.signal,
    }));
    return () => controller.abort();
  }, []);

  return <header ref={ref}>{children}</header>;
}
