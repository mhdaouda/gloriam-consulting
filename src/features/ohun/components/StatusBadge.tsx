import type { ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

const TONE_STYLES: Record<BadgeTone, string> = {
  neutral:
    'border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] text-[var(--ohun-text-muted)]',
  primary:
    'border-[var(--ohun-primary)]/45 bg-[var(--ohun-surface)] text-[var(--ohun-primary)]',
  accent:
    'border-[var(--ohun-accent)]/50 bg-[var(--ohun-surface)] text-[var(--ohun-accent)]',
  success:
    'border-[var(--ohun-success-border)] bg-[var(--ohun-success-bg)] text-[var(--ohun-success)]',
  warning:
    'border-[var(--ohun-warning-border)] bg-[var(--ohun-warning-bg)] text-[var(--ohun-warning)]',
  danger:
    'border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] text-[var(--ohun-danger)]',
  info:
    'border-[var(--ohun-info-border)] bg-[var(--ohun-info-bg)] text-[var(--ohun-info)]',
};

export function StatusBadge({
  tone = 'neutral',
  children,
  className = '',
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] leading-4 whitespace-nowrap ${TONE_STYLES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
