'use client';

import { FaBriefcase, FaHome, FaUserCheck } from 'react-icons/fa';
import { useOhunT } from '../i18n/useOhunT';
import type { CaseMember, DemoRole, OhunLocale } from '../types/ohun';

const ROLE_OPTIONS: Array<{
  role: DemoRole;
  icon: typeof FaBriefcase;
}> = [
  { role: 'pro_owner', icon: FaBriefcase },
  { role: 'family_owner', icon: FaHome },
  { role: 'heir_participant', icon: FaUserCheck },
];

type RoleSwitcherProps = {
  locale: OhunLocale;
  activeRole: DemoRole;
  activeActor: CaseMember | null;
  onSelectRole: (role: DemoRole) => void;
};

export function RoleSwitcher({
  locale,
  activeRole,
  activeActor,
  onSelectRole,
}: RoleSwitcherProps) {
  const t = useOhunT(locale).workspace.roles;

  return (
    <section
      className="ohun-card rounded-2xl p-4 sm:p-5"
      aria-label={t.label}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ohun-text-soft)]">
          {t.label}
        </p>
        {activeActor && (
          <p className="text-xs text-[var(--ohun-text-muted)]">
            <span className="font-semibold text-[var(--ohun-text)]">
              {activeActor.fullName}
            </span>{' '}
            · {activeActor.relationship}
          </p>
        )}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {ROLE_OPTIONS.map(({ role, icon: Icon }) => {
          const isActive = activeRole === role;
          const copy = t[role];
          return (
            <button
              key={role}
              type="button"
              onClick={() => onSelectRole(role)}
              aria-pressed={isActive}
              className={`rounded-xl border px-3.5 py-3 text-left transition ${
                isActive
                  ? 'border-[var(--ohun-primary)] bg-[var(--ohun-primary-soft)]'
                  : 'border-[var(--ohun-border)] bg-[var(--ohun-surface)] hover:border-[var(--ohun-border-strong)] hover:bg-[var(--ohun-surface-muted)]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? 'text-[var(--ohun-primary)]' : 'text-[var(--ohun-text-soft)]'
                  }`}
                  aria-hidden
                />
                <span
                  className={`text-sm font-semibold ${
                    isActive ? 'text-[var(--ohun-primary)]' : 'text-[var(--ohun-text)]'
                  }`}
                >
                  {copy.label}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ohun-text-muted)]">
                {copy.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
