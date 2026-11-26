type P = { size?: number; className?: string };

/** Monograma EF: E e F compartilham a barra superior; o quadrado azul é o cursor. */
export function EFMark({ size = 28, className }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className={className}>
      <g fill="currentColor">
        <rect x="3" y="4" width="3.5" height="24" />
        <rect x="3" y="4" width="25" height="3.5" />
        <rect x="3" y="14.25" width="9" height="3.5" />
        <rect x="3" y="24.5" width="10.5" height="3.5" />
        <rect x="16.5" y="4" width="3.5" height="24" />
        <rect x="16.5" y="14.25" width="9" height="3.5" />
      </g>
      <rect x="24.5" y="24.5" width="3.5" height="3.5" fill="#3D6BFF" />
    </svg>
  );
}

export function Arrow({ size = 18, className = "", up = false }: P & { up?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden className={`arw ${className}`}>
      {up ? <path d="M5 15 15 5M7 5h8v8" /> : <path d="M2 10h15M11.5 4.5 17 10l-5.5 5.5" />}
    </svg>
  );
}

export function WhatsApp({ size = 18, className }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35zM12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41z" />
    </svg>
  );
}
