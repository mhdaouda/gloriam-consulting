type OhunSealProps = {
  className?: string;
  label?: string;
};

/**
 * Sceau patrimonial — rosette gravée rappelant un sceau de notaire / archive de famille.
 */
export function OhunSeal({ className = 'h-24 w-24', label }: OhunSealProps) {
  // Scalloped rosette path computed from 24 lobes around a circle
  const cx = 60;
  const cy = 60;
  const outer = 54;
  const inner = 48;
  const points = 72;
  let d = '';
  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const r = i % 3 === 0 ? outer : i % 3 === 1 ? inner + 1 : inner;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  d += 'Z';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d={d} fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="42" stroke="currentColor" strokeWidth="1.4" />
      <circle cx={cx} cy={cy} r="38" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2.5" />
      <circle cx={cx} cy={cy} r="24" stroke="currentColor" strokeWidth="1.2" />
      {/* Monogram O / arch */}
      <path
        d="M49 76V55C49 48.9249 53.9249 44 60 44C66.0751 44 71 48.9249 71 55V76"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path d="M60 50V76" stroke="currentColor" strokeWidth="2" />
      <path d="M44 77H76" stroke="currentColor" strokeWidth="2" />
      <text
        x={cx}
        y="33"
        textAnchor="middle"
        fill="currentColor"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="2.2"
        style={{ fontFamily: 'Georgia, serif' }}
      >
        OHUN
      </text>
      {label && (
        <text
          x={cx}
          y="93"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.2"
          fontWeight="700"
          letterSpacing="1.4"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          {label}
        </text>
      )}
    </svg>
  );
}
