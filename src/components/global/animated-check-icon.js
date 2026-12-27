import React from "react";

export default function AnimatedCheckIcon({ size = 40, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 52 52"
      fill="none"
      aria-hidden="true"
      className={`animate-check-pop ${className}`.trim()}
    >
      <circle
        cx="26"
        cy="26"
        r="23"
        pathLength="100"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className="animate-check-circle"
      />
      <path
        d="M15.5 26.8L22.5 33.8L37 18.5"
        pathLength="100"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-check-stroke"
      />
    </svg>
  );
}
