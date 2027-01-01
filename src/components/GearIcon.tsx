import React from "react";

/* Chunky gear that still reads as a gear at button size. */
const GEAR = "M40.7 16.3L42.2 1.6L57.8 1.6L59.3 16.3L67.3 19.5L78.7 10.3L89.7 21.3L80.5 32.7L83.7 40.7L98.4 42.2L98.4 57.8L83.7 59.3L80.5 67.3L89.7 78.7L78.7 89.7L67.3 80.5L59.3 83.7L57.8 98.4L42.2 98.4L40.7 83.7L32.7 80.5L21.3 89.7L10.3 78.7L19.5 67.3L16.3 59.3L1.6 57.8L1.6 42.2L16.3 40.7L19.5 32.7L10.3 21.3L21.3 10.3L32.7 19.5ZM50 35a15 15 0 1 0 0 30a15 15 0 1 0 0-30Z";

export default function GearIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path d={GEAR} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
