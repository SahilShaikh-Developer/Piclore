const svgDefaults = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": "true",
};

function mergeIconClass(className) {
  return className ? `ds-icon ${className}` : "ds-icon";
}

export function Home({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    </svg>
  );
}

export function Search({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

export function PlusSquare({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </svg>
  );
}

export function Heart({ size = 20, filled = false, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      fill={filled ? "currentColor" : "none"}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

export function Comment({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function Bookmark({
  size = 20,
  filled = false,
  className = "",
  ...props
}) {
  return (
    <svg
      {...svgDefaults}
      fill={filled ? "currentColor" : "none"}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function Send({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22l-4-9-9-4z" />
    </svg>
  );
}

export function User({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function Settings({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

export function Close({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

export function Check({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function Alert({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}

export function LogOut({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}

export function Eye({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function EyeOff({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a21.77 21.77 0 0 1 5.06-5.94" />
      <path d="M9.9 5.24A10.94 10.94 0 0 1 12 5c6.5 0 10 7 10 7a21.77 21.77 0 0 1-2.16 3.19" />
      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
      <path d="M2 2l20 20" />
    </svg>
  );
}

export function Sun({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M4.93 4.93l1.41 1.41" />
      <path d="M17.66 17.66l1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M6.34 17.66l-1.41 1.41" />
      <path d="M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function Moon({ size = 20, className = "", ...props }) {
  return (
    <svg
      {...svgDefaults}
      width={size}
      height={size}
      className={mergeIconClass(className)}
      {...props}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
