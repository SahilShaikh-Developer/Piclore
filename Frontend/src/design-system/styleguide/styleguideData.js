export const colorGroups = [
  {
    title: "Canvas and Surfaces",
    items: [
      { token: "--ds-color-bg", label: "Main Background", cssVar: "var(--ds-color-bg)", dark: "#070B18", light: "#F3F7FC" },
      { token: "--ds-color-bg-secondary", label: "Secondary Navy", cssVar: "var(--ds-color-bg-secondary)", dark: "#0D1630", light: "#E9EFF8" },
      { token: "--ds-color-bg-elevated", label: "Elevated Fallback", cssVar: "var(--ds-color-bg-elevated)", dark: "#111C35", light: "#FFFFFF" },
      { token: "--ds-color-surface", label: "Surface Primary", cssVar: "var(--ds-color-surface)", dark: "rgba(255, 255, 255, 0.06)", light: "rgba(255, 255, 255, 0.72)" },
      { token: "--ds-color-surface-hover", label: "Surface Hover", cssVar: "var(--ds-color-surface-hover)", dark: "rgba(255, 255, 255, 0.09)", light: "rgba(255, 255, 255, 0.92)" },
      { token: "--ds-color-border", label: "Glass Border", cssVar: "var(--ds-color-border)", dark: "rgba(255, 255, 255, 0.12)", light: "rgba(11, 26, 58, 0.10)" },
      { token: "--ds-color-border-strong", label: "Input Boundary", cssVar: "var(--ds-color-border-strong)", dark: "rgba(255, 255, 255, 0.18)", light: "rgba(11, 26, 58, 0.55)" },
    ],
  },
  {
    title: "Accents and Glow",
    items: [
      { token: "--ds-color-accent-fill", label: "Primary Button Fill", cssVar: "var(--ds-color-accent-fill)", dark: "#2563EB", light: "#2563EB" },
      { token: "--ds-color-accent", label: "Primary Blue", cssVar: "var(--ds-color-accent)", dark: "#3B82F6", light: "#1D4ED8" },
      { token: "--ds-color-electric", label: "Electric Blue", cssVar: "var(--ds-color-electric)", dark: "#60A5FA", light: "#1D4ED8" },
      { token: "--ds-color-cyan", label: "Cyan Highlight", cssVar: "var(--ds-color-cyan)", dark: "#22D3EE", light: "#0891B2" },
      { token: "--ds-color-glow", label: "Blue Glow", cssVar: "var(--ds-color-glow)", dark: "rgba(59, 130, 246, 0.25)", light: "rgba(37, 99, 235, 0.16)" },
      { token: "--ds-color-focus-ring", label: "Focus Ring", cssVar: "var(--ds-color-focus-ring)", dark: "#22D3EE", light: "#2563EB" },
    ],
  },
  {
    title: "Typography and Feedback",
    items: [
      { token: "--ds-color-text", label: "Text Primary", cssVar: "var(--ds-color-text)", dark: "#F8FAFC", light: "#0B1A3A" },
      { token: "--ds-color-text-secondary", label: "Text Secondary", cssVar: "var(--ds-color-text-secondary)", dark: "#CBD5E1", light: "#33466B" },
      { token: "--ds-color-text-muted", label: "Text Muted", cssVar: "var(--ds-color-text-muted)", dark: "#94A3B8", light: "#4D5C79" },
      { token: "--ds-color-like", label: "Social Like", cssVar: "var(--ds-color-like)", dark: "#FF4D6D", light: "#E11D48" },
      { token: "--ds-color-success", label: "Success State", cssVar: "var(--ds-color-success)", dark: "#22C55E", light: "#166534" },
      { token: "--ds-color-error", label: "Error Border", cssVar: "var(--ds-color-error)", dark: "#EF4444", light: "#DC2626" },
      { token: "--ds-color-error-text", label: "Error Text", cssVar: "var(--ds-color-error-text)", dark: "#F87171", light: "#B91C1C" },
    ],
  },
];

export const contrastAuditDate = "2026-12-14";

export const contrastAuditRows = [
  { pair: "text", background: "bg / surface / glass-strong", min: "4.5:1", light: "15.96–16.92:1", dark: "18.76–14.00:1" },
  { pair: "text-secondary", background: "bg / surface / glass-strong", min: "4.5:1", light: "8.76–9.29:1", dark: "13.22–9.86:1" },
  { pair: "text-muted", background: "bg / glass-med (orb-cyan) / modal (orb-cyan)", min: "4.5:1", light: "6.25 / 6.40 / 5.87:1", dark: "7.65 / 4.85 / 5.55:1 (raw gStrC 4.39)" },
  { pair: "accent-text", background: "bg / surface / glass-medium", min: "4.5:1", light: "6.23 / 6.57 / 6.55:1", dark: "7.72 / 6.85 / 6.32:1" },
  { pair: "nav-active-text", background: "surface-hover over glass-medium (orb-cyan)", min: "4.5:1", light: "6.69 (6.67):1", dark: "6.08 (4.68):1" },
  { pair: "error-text", background: "bg / surface / glass-medium (orb-cyan)", min: "4.5:1", light: "6.01 / 6.34 / 6.15:1", dark: "8.47 / 7.52 / 5.37:1" },
  { pair: "success", background: "bg / bg-secondary / surface (orb-blue)", min: "4.5:1", light: "6.63 / 6.17 / 6.66:1", dark: "8.61 / 7.85 / 6.34:1" },
  { pair: "on-accent", background: "accent-fill / accent-fill-hover", min: "4.5:1", light: "5.17 / 6.70:1", dark: "4.94 / 6.41:1" },
  { pair: "on-accent", background: "danger-fill / danger-fill-hover", min: "4.5:1", light: "4.83 / 6.47:1", dark: "4.62 / 6.18:1" },
  { pair: "focus-ring", background: "bg / surface", min: "3.0:1", light: "4.80 / 5.06:1", dark: "10.86 / 9.63:1" },
  { pair: "field-border", background: "bg / auth glass-med (orb-cyan)", min: "3.0:1", light: "3.83 / 3.85:1", dark: "3.64 / 3.27:1" },
  { pair: "field-border-hover", background: "bg / auth glass-med (orb-cyan)", min: "3.0:1", light: "6.23 / 6.37:1", dark: "6.25 / 4.95:1" },
  { pair: "border-strong", background: "bg / surface", min: "3.0:1", light: "3.83 / 3.89:1", dark: "1.65 / 1.76:1 (fail)" },
  { pair: "like (heart)", background: "bg / surface", min: "3.0:1", light: "4.37 / 4.60:1", dark: "6.11 / 5.42:1" },
  { pair: "icon (text-secondary)", background: "surface", min: "3.0:1", light: "9.23:1", dark: "11.73:1" },
];

export const typeSamples = [
  {
    role: "Display",
    meta: "--ds-text-display / 700 / 1.2",
    className: "ds-sg-type-display",
    sample: "Midnight Glass Interface",
  },
  {
    role: "Heading",
    meta: "--ds-text-2xl / 700 / 1.2",
    className: "ds-sg-type-h2",
    sample: "Focused conversations over frosted navy depth",
  },
  {
    role: "Subheading",
    meta: "--ds-text-xl / 600 / 1.35",
    className: "ds-sg-type-h3",
    sample: "Clean spatial hierarchy for photo feeds and profiles",
  },
  {
    role: "Body",
    meta: "--ds-text-md / 400 / 1.5",
    className: "ds-sg-type-body",
    sample: "Plus Jakarta Sans keeps captions, comments, and action controls effortless to read on deep navy.",
  },
  {
    role: "Secondary",
    meta: "--ds-text-sm / 400 / 1.5",
    className: "ds-sg-type-secondary",
    sample: "Timestamps, profile bios, and supporting field hints stay legible across surfaces.",
  },
  {
    role: "Caption",
    meta: "--ds-text-xs / 500 / 1.5",
    className: "ds-sg-type-muted",
    sample: "Updated 4 minutes ago at Marina Pier",
  },
];

export const avatarSampleSvg =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%231D4ED8'/%3E%3Cstop offset='100%25' stop-color='%2322D3EE'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='80' height='80' fill='%230D1630'/%3E%3Ccircle cx='40' cy='31' r='14' fill='url(%23g)'/%3E%3Cpath d='M16 70c4-14 14-20 24-20s20 6 24 20' fill='url(%23g)'/%3E%3C/svg%3E";
