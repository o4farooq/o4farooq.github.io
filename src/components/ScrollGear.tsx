import React, { useEffect, useRef, useState } from "react";
import UpIcon from "@mui/icons-material/ArrowUpward";
import "../assets/styles/ScrollGear.scss";

const GEAR = "M44.1 12.5L45.9 2.2L54.1 2.2L55.9 12.5L63.7 14.6L70.4 6.5L77.4 10.6L73.9 20.4L79.6 26.1L89.4 22.6L93.5 29.6L85.4 36.3L87.5 44.1L97.8 45.9L97.8 54.1L87.5 55.9L85.4 63.7L93.5 70.4L89.4 77.4L79.6 73.9L73.9 79.6L77.4 89.4L70.4 93.5L63.7 85.4L55.9 87.5L54.1 97.8L45.9 97.8L44.1 87.5L36.3 85.4L29.6 93.5L22.6 89.4L26.1 79.6L20.4 73.9L10.6 77.4L6.5 70.4L14.6 63.7L12.5 55.9L2.2 54.1L2.2 45.9L12.5 44.1L14.6 36.3L6.5 29.6L10.6 22.6L20.4 26.1L26.1 20.4L22.6 10.6L29.6 6.5L36.3 14.6ZM50 26a24 24 0 1 0 0 48a24 24 0 1 0 0-48Z";

/* Gold gear in the corner that turns as the page scrolls. Clicking it goes back
   to the top. */
export default function ScrollGear() {
  const gear = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Where the gear floats over the page, it only shows while scrolling back up
    // (or at the very end, where there is room for it).
    const floating = window.matchMedia("(max-width: 1240px)");
    let last = window.scrollY;
    let goingUp = false;

    const turn = () => {
      // The page is held still behind an open project.
      if (document.body.hasAttribute("data-scroll")) return;
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        goingUp = y < last;
        last = y;
      }
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setVisible(y > window.innerHeight * 0.5 && (!floating.matches || goingUp || atEnd));
      if (gear.current && !still.matches) {
        gear.current.style.transform = `rotate(${y * 0.2}deg)`;
      }
    };

    turn();
    window.addEventListener("scroll", turn, { passive: true });
    return () => window.removeEventListener("scroll", turn);
  }, []);

  const toTop = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={`scroll-gear${visible ? " visible" : ""}`}
      aria-label="Back to top"
      onClick={toTop}
    >
      <svg ref={gear} viewBox="0 0 100 100" aria-hidden="true">
        <path d={GEAR} fillRule="evenodd" />
      </svg>
      <UpIcon />
    </button>
  );
}
