const iconClass = 'h-8 w-8 text-amber';
const smallIconClass = 'mt-1 h-5 w-5 shrink-0 text-amber';

export function ShieldIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.25 19 6v5.3c0 4.45-2.78 7.75-7 9.45-4.22-1.7-7-5-7-9.45V6l7-2.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScaleIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4v15M7 7h10M5 20h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m7 7-3 6h6L7 7Zm10 0-3 6h6l-3-6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function GavelIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m13.5 5 5.5 5.5M8 10.5 13.5 5l5.5 5.5-5.5 5.5L8 10.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="m5 18 4-4m-5 6h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function VideoIcon() {
  return (
    <svg className={smallIconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h10v10H4V7Zm10 3.5 5-3v9l-5-3v-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function ChartIcon() {
  return (
    <svg className={smallIconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19V5h14v14H5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 16v-4m3 4V8m3 8v-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function HandshakeIcon() {
  return (
    <svg className={smallIconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m7 13 3.2-3.2a2.7 2.7 0 0 1 3.8 0l3 3M4 12l4-4 3 3m9 1-4-4-2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m8 15 2 2 2-2 2 2 3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
