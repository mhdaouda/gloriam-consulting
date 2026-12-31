export function OhunBrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="var(--ohun-primary)" />
      <path
        d="M11 25V16.5C11 12.9101 13.9101 10 17.5 10H18.5C22.0899 10 25 12.9101 25 16.5V25"
        stroke="var(--ohun-primary-contrast)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M18 14.5V25"
        stroke="var(--ohun-accent)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M9 25.5H27"
        stroke="var(--ohun-primary-contrast)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
