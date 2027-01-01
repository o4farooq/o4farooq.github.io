import React, { useEffect, useRef, useState } from "react";

/* Section heading that slides in, with a gold line drawing under it, the first
   time it scrolls into view. Styles are in index.scss. */
export default function SectionTitle({ children }: { children: React.ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!heading.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.5, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(heading.current);
    return () => observer.disconnect();
  }, []);

  return (
    <h1 ref={heading} className={`section-title${shown ? " shown" : ""}`}>
      <span>{children}</span>
    </h1>
  );
}
