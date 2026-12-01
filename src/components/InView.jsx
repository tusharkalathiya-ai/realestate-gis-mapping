"use client";
import { useEffect, useRef, useState } from "react";

// Wraps content that animates in once it scrolls into view. It sets data-anim
// after mount (so nothing is hidden without JavaScript) and data-inview the first
// time at least `threshold` of it is visible. The CSS decides what moves.
export default function InView({ as: Tag = "div", threshold = 0.3, children, ...props }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setReady(true);
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return <Tag ref={ref} data-anim={ready || undefined} data-inview={inView || undefined} {...props}>{children}</Tag>;
}
