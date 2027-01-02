export function OhunBrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="38" height="38" fill="var(--ohun-primary)" />
      <rect x="4.5" y="4.5" width="31" height="31" stroke="var(--ohun-primary-contrast)" strokeOpacity="0.45" strokeWidth="1" />
      <path
        d="M12 28V18C12 13.5817 15.5817 10 20 10C24.4183 10 28 13.5817 28 18V28"
        stroke="var(--ohun-primary-contrast)"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path d="M20 15V28" stroke="var(--ohun-accent)" strokeWidth="2" strokeLinecap="square" />
      <path d="M10 28H30" stroke="var(--ohun-primary-contrast)" strokeWidth="1.8" strokeLinecap="square" />
      <circle cx="20" cy="8.5" r="1" fill="var(--ohun-accent)" />
    </svg>
  );
}
