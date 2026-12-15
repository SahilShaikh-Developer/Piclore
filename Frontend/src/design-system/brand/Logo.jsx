import { useId } from "react";
import "./logo.scss";

const BUBBLE_PATH = "M 4 50 A 46 46 0 1 1 24.3 88.2 L 4 98 Z";

const BLADE_SEPARATORS = [
  { x1: 50, y1: 36.5, x2: 42.02, y2: 16.74 },
  { x1: 61.69, y1: 43.25, x2: 74.81, y2: 26.46 },
  { x1: 61.69, y1: 56.75, x2: 82.79, y2: 59.72 },
  { x1: 50, y1: 63.5, x2: 57.98, y2: 83.26 },
  { x1: 38.31, y1: 56.75, x2: 25.19, y2: 73.54 },
  { x1: 38.31, y1: 43.25, x2: 17.21, y2: 40.28 },
];

const Logo = ({ variant = "full", size = "md" }) => {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `piclore-grad-${safeId}`;
  const maskId = `piclore-mask-${safeId}`;
  const isMarkOnly = variant === "mark";
  const resolvedSize = size === "sm" || size === "lg" ? size : "md";

  const svgProps = isMarkOnly
    ? { role: "img", "aria-label": "Piclore" }
    : { "aria-hidden": "true" };

  return (
    <span className={`ds-logo ds-logo--${resolvedSize}`}>
      <svg
        className="ds-logo__mark"
        viewBox="0 0 100 100"
        fill="none"
        {...svgProps}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: "var(--ds-color-brand-start)" }} />
            <stop offset="55%" style={{ stopColor: "var(--ds-color-brand-mid)" }} />
            <stop offset="100%" style={{ stopColor: "var(--ds-color-brand-end)" }} />
          </linearGradient>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            <path d={BUBBLE_PATH} fill="white" />
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="black"
              strokeWidth="3"
            />
            {BLADE_SEPARATORS.map((line, index) => (
              <line
                key={index}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="black"
                strokeWidth="3"
                strokeLinecap="butt"
              />
            ))}
            <circle cx="50" cy="50" r="14" fill="black" />
          </mask>
        </defs>
        <path
          d={BUBBLE_PATH}
          fill={`url(#${gradId})`}
          mask={`url(#${maskId})`}
        />
      </svg>
      {!isMarkOnly ? <span className="ds-logo__wordmark">Piclore</span> : null}
    </span>
  );
};

export default Logo;
