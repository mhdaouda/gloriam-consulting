'use client';

import { useState } from 'react';
import { FaEnvelope, FaUserPlus, FaTimes } from 'react-icons/fa';
import { StatusBadge } from './StatusBadge';
import { formatDate } from '../utils/format';
import { useOhunT } from '../i18n/useOhunT';
import type {
  CaseMember,
  DemoRole,
  InviteMemberInput,
  OhunLocale,
  OhunRole,
} from '../types/ohun';

type ParticipantsPanelProps = {
  locale: OhunLocale;
  activeRole: DemoRole;
  members: CaseMember[];
  onInvite: (input: Omit<InviteMemberInput, 'caseId'>) => Promise<boolean>;
};

export function ParticipantsPanel({
  locale,
  activeRole,
  members,
  onInvite,
}: ParticipantsPanelProps) {
  const dict = useOhunT(locale).workspace;
  const t = dict.participants;
  const [inviteOpen, setInviteOpen] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<OhunRole>('heir_participant');
  const [relationship, setRelationship] = useState('');
  const [error, setError] = useState<string | null>(null);

  const canInvite = activeRole === 'pro_owner' || activeRole === 'family_owner';

  const roleTone = (r: OhunRole) => {
    if (r === 'pro_owner') return 'primary' as const;
    if (r === 'family_owner') return 'accent' as const;
    if (r === 'heir_participant') return 'info' as const;
    return 'neutral' as const;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setError(t.requiredError);
      return;
    }
    setError(null);
    const ok = await onInvite({ fullName, email, role, relationship });
    if (ok) {
      setFullName('');
      setEmail('');
      setRelationship('');
      setRole('heir_participant');
      setInviteOpen(false);
    }
  };

  return (
    <section className="ohun-card rounded-2xl p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)]">
            {t.title}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--ohun-text-muted)]">{t.subtitle}</p>
        </div>

        {canInvite && (
          <button
            type="button"
            onClick={() => setInviteOpen((prev) => !prev)}
            className="ohun-btn-primary ohun-no-print inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold shrink-0"
          >
            {inviteOpen ? (
              <FaTimes className="h-3 w-3" aria-hidden />
            ) : (
              <FaUserPlus className="h-3.5 w-3.5" aria-hidden />
            )}
            {inviteOpen ? t.cancel : t.invite}
          </button>
        )}
      </div>

      {inviteOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-5 space-y-4 rounded-2xl border border-[var(--ohun-border-strong)] bg-[var(--ohun-surface-muted)]/60 p-4"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--ohun-text)]">
            {t.inviteTitle}
          </p>
          {error && (
            <p className="rounded-xl border border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] px-3 py-2 text-xs font-medium text-[var(--ohun-danger)]">
              {error}
            </p>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ohun-text)]">
                {t.fullName} *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="ohun-input w-full rounded-xl px-3 py-2 text-xs"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ohun-text)]">
                {t.email} *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ohun-input w-full rounded-xl px-3 py-2 text-xs"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ohun-text)]">
                {t.role}
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as OhunRole)}
                className="ohun-input w-full rounded-xl px-3 py-2 text-xs"
              >
                <option value="heir_participant">{dict.roles.heir_participant.label}</option>
                <option value="family_owner">{dict.roles.family_owner.label}</option>
                <option value="pro_owner">{dict.roles.pro_owner.label}</option>
                <option value="observer">{dict.roles.observer.label}</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ohun-text)]">
                {t.relationship}
              </label>
              <input
                type="text"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                placeholder={t.relationshipPlaceholder}
                className="ohun-input w-full rounded-xl px-3 py-2 text-xs"
              />
            </div>
          </div>
          <p className="text-[11px] text-[var(--ohun-text-soft)]">{t.observerHint}</p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setInviteOpen(false)}
              className="ohun-btn-secondary rounded-lg px-3.5 py-1.5 text-xs font-semibold"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="ohun-btn-primary rounded-lg px-4 py-1.5 text-xs font-semibold"
            >
              {t.submitInvite}
            </button>
          </div>
        </form>
      )}

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        {members.map((member) => (
          <article
            key={member.id}
            className="rounded-2xl border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)]/40 p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[var(--ohun-text)]">
                  {member.fullName}
                </h4>
                <p className="mt-0.5 text-xs text-[var(--ohun-text-muted)]">
                  {member.title || member.relationship}
                </p>
              </div>
              <StatusBadge tone={roleTone(member.role)}>
                {dict.roles[member.role].short}
              </StatusBadge>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ohun-border)] pt-2.5 text-[11px] text-[var(--ohun-text-soft)]">
              <span className="inline-flex items-center gap-1.5 truncate">
                <FaEnvelope className="h-3 w-3 shrink-0" aria-hidden />
                {member.email}
              </span>
              <span>
                {t.joinedOn} {formatDate(member.joinedAt, locale)}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
