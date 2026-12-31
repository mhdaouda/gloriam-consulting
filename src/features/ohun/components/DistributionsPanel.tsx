'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaExclamationTriangle,
  FaPaperclip,
  FaPlus,
  FaReply,
  FaShieldAlt,
  FaTimes,
} from 'react-icons/fa';
import { StatusBadge } from './StatusBadge';
import { formatCurrency, formatDateTime } from '../utils/format';
import { interpolate, useOhunT } from '../i18n/useOhunT';
import type {
  CaseMember,
  Confirmation,
  ConfirmationStatus,
  CreateDistributionInput,
  DemoRole,
  Distribution,
  DistributionStatus,
  DistributionType,
  EstateAsset,
  EstateCase,
  OhunLocale,
  ProofDocument,
  ReplyToDisputeInput,
  SubmitConfirmationInput,
} from '../types/ohun';

type DistributionsPanelProps = {
  locale: OhunLocale;
  activeRole: DemoRole;
  activeActor: CaseMember;
  currency: EstateCase['currency'];
  hideValues: boolean;
  assets: EstateAsset[];
  members: CaseMember[];
  distributions: Distribution[];
  proofs: ProofDocument[];
  confirmations: Confirmation[];
  allocationTotalsByAsset: Record<string, number>;
  initialAssetIdForCreate: string | null;
  onClearInitialAsset: () => void;
  onCreateDistribution: (input: Omit<CreateDistributionInput, 'caseId'>) => Promise<boolean>;
  onOpenProofs: (distributionId: string) => void;
  onSubmitConfirmation: (input: Omit<SubmitConfirmationInput, 'caseId'>) => Promise<boolean>;
  onReplyToDispute: (input: Omit<ReplyToDisputeInput, 'caseId'>) => Promise<boolean>;
};

export function DistributionsPanel({
  locale,
  activeRole,
  activeActor,
  currency,
  hideValues,
  assets,
  members,
  distributions,
  proofs,
  confirmations,
  allocationTotalsByAsset,
  initialAssetIdForCreate,
  onClearInitialAsset,
  onCreateDistribution,
  onOpenProofs,
  onSubmitConfirmation,
  onReplyToDispute,
}: DistributionsPanelProps) {
  const dict = useOhunT(locale).workspace;
  const t = dict.distributions;

  const [statusFilter, setStatusFilter] = useState<'all' | ConfirmationStatus>('all');
  const [createOpen, setCreateOpen] = useState(false);

  // Create distribution form state
  const assignableAssets = useMemo(() => assets.filter((a) => a.side === 'asset'), [assets]);
  const [assetId, setAssetId] = useState('');
  const [recipientMemberId, setRecipientMemberId] = useState('');
  const [distributionType, setDistributionType] = useState<DistributionType>('in_kind');
  const [sharePercent, setSharePercent] = useState('33');
  const [amount, setAmount] = useState('');
  const [quantityLabel, setQuantityLabel] = useState('');
  const [distStatus, setDistStatus] = useState<DistributionStatus>('planned');
  const [note, setNote] = useState('');

  // Inline confirmation / dispute / reply state
  const [actionTarget, setActionTarget] = useState<{
    distributionId: string;
    mode: 'confirm' | 'dispute';
  } | null>(null);
  const [actionComment, setActionComment] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replyError, setReplyError] = useState<string | null>(null);

  const canManage = activeRole === 'pro_owner' || activeRole === 'family_owner';

  useEffect(() => {
    if (initialAssetIdForCreate && canManage) {
      setAssetId(initialAssetIdForCreate);
      setCreateOpen(true);
      onClearInitialAsset();
    }
  }, [initialAssetIdForCreate, canManage, onClearInitialAsset]);

  useEffect(() => {
    if (!createOpen) return;
    if (!assetId && assignableAssets[0]) setAssetId(assignableAssets[0].id);
    if (!recipientMemberId) {
      const preferred =
        members.find((m) => m.role === 'heir_participant') ?? members[0];
      if (preferred) setRecipientMemberId(preferred.id);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCreateOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [createOpen, assetId, assignableAssets, recipientMemberId, members]);

  const overAllocatedAssets = useMemo(() => {
    return Object.entries(allocationTotalsByAsset)
      .filter(([, total]) => total > 100)
      .map(([id, total]) => ({
        asset: assets.find((a) => a.id === id),
        total,
      }))
      .filter((item) => Boolean(item.asset));
  }, [allocationTotalsByAsset, assets]);

  const rows = useMemo(() => {
    return distributions
      .map((dist) => {
        const asset = assets.find((a) => a.id === dist.assetId);
        const recipient = members.find((m) => m.id === dist.recipientMemberId);
        const confirmation = confirmations.find((c) => c.distributionId === dist.id);
        const linkedProofs = proofs.filter((p) => p.distributionId === dist.id);
        const confStatus: ConfirmationStatus = confirmation?.status ?? 'pending';
        return { dist, asset, recipient, confirmation, linkedProofs, confStatus };
      })
      .filter((row) => statusFilter === 'all' || row.confStatus === statusFilter);
  }, [distributions, assets, members, confirmations, proofs, statusFilter]);

  const currentPercentForSelected = assetId ? allocationTotalsByAsset[assetId] ?? 0 : 0;
  const parsedPercent = Number(sharePercent.replace(',', '.')) || 0;
  const projectedTotal =
    distributionType === 'percentage' ? currentPercentForSelected + parsedPercent : currentPercentForSelected;
  const remainingForSelected = Math.max(0, 100 - currentPercentForSelected);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetId || !recipientMemberId) return;
    const ok = await onCreateDistribution({
      assetId,
      recipientMemberId,
      distributionType,
      sharePercent: distributionType === 'percentage' ? parsedPercent : undefined,
      amount:
        distributionType === 'amount'
          ? Number(amount.replace(',', '.')) || 0
          : undefined,
      quantityLabel,
      status: distStatus,
      note,
    });
    if (ok) {
      setNote('');
      setQuantityLabel('');
      setAmount('');
      setCreateOpen(false);
    }
  };

  const handleConfirmOrDispute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionTarget) return;
    if (actionTarget.mode === 'dispute' && !actionComment.trim()) {
      setActionError(t.disputeRequiredError);
      return;
    }
    setActionError(null);
    const ok = await onSubmitConfirmation({
      distributionId: actionTarget.distributionId,
      status: actionTarget.mode === 'confirm' ? 'confirmed' : 'disputed_question',
      comment: actionComment,
    });
    if (ok) {
      setActionTarget(null);
      setActionComment('');
    }
  };

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyTargetId) return;
    if (!replyText.trim()) {
      setReplyError(t.replyRequiredError);
      return;
    }
    setReplyError(null);
    const ok = await onReplyToDispute({
      confirmationId: replyTargetId,
      reply: replyText,
    });
    if (ok) {
      setReplyTargetId(null);
      setReplyText('');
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

        {canManage && assignableAssets.length > 0 && members.length > 0 && (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="ohun-btn-primary ohun-no-print inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold shrink-0"
          >
            <FaPlus className="h-3 w-3" aria-hidden />
            {t.add}
          </button>
        )}
      </div>

      {/* RM-04 Over-allocation alert banner */}
      {overAllocatedAssets.map(({ asset, total }) => (
        <div
          key={asset!.id}
          className="mt-4 flex items-start gap-3 rounded-xl border border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] p-3.5 text-xs text-[var(--ohun-danger)]"
          role="alert"
        >
          <FaExclamationTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <div>
            <p className="font-bold">{t.allocationAlertTitle}</p>
            <p className="mt-0.5">
              {interpolate(t.allocationAlertBody, {
                asset: asset!.title,
                total: Math.round(total),
              })}
            </p>
          </div>
        </div>
      ))}

      {/* Status filter pills */}
      <div className="ohun-no-print mt-5 flex flex-wrap gap-2">
        {(['all', 'confirmed', 'pending', 'disputed_question'] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              statusFilter === status
                ? 'border-[var(--ohun-primary)] bg-[var(--ohun-primary-soft)] text-[var(--ohun-primary)]'
                : 'border-[var(--ohun-border)] bg-[var(--ohun-surface)] text-[var(--ohun-text-muted)] hover:border-[var(--ohun-border-strong)]'
            }`}
          >
            {status === 'all' ? t.filterAll : t.confirmationStatuses[status]}
          </button>
        ))}
      </div>

      {/* Distributions list */}
      {rows.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[var(--ohun-border-strong)] py-10 text-center text-sm text-[var(--ohun-text-muted)]">
          {t.empty}
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {rows.map(({ dist, asset, recipient, confirmation, linkedProofs, confStatus }) => {
            const isRecipientSelf = recipient?.id === activeActor.id;
            const totalForAsset = allocationTotalsByAsset[dist.assetId] ?? 0;
            const isOver = dist.distributionType === 'percentage' && totalForAsset > 100;
            const isActionOpen = actionTarget?.distributionId === dist.id;
            const isReplyOpen = replyTargetId === confirmation?.id;

            return (
              <article
                key={dist.id}
                className="rounded-2xl border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)]/40 p-4 sm:p-5"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-bold text-[var(--ohun-text)]">
                        {asset?.title ?? '—'}
                      </h4>
                      <StatusBadge tone="neutral">{t.types[dist.distributionType]}</StatusBadge>
                      <StatusBadge
                        tone={
                          dist.status === 'handed_over'
                            ? 'primary'
                            : dist.status === 'cancelled'
                            ? 'danger'
                            : 'neutral'
                        }
                      >
                        {t.statuses[dist.status]}
                      </StatusBadge>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ohun-text-muted)]">
                      <span>
                        {t.recipientLabel} :{' '}
                        <strong className="text-[var(--ohun-text)]">
                          {recipient?.fullName ?? '—'}
                        </strong>
                      </span>
                      {dist.distributionType === 'percentage' && (
                        <span className={`ohun-num font-semibold ${isOver ? 'text-[var(--ohun-danger)]' : 'text-[var(--ohun-text)]'}`}>
                          {dist.sharePercent ?? 0} %
                        </span>
                      )}
                      {dist.distributionType === 'amount' && (
                        <span className="ohun-num font-semibold text-[var(--ohun-text)]">
                          {hideValues
                            ? dict.summary.hiddenPlaceholder
                            : formatCurrency(dist.amount, currency, locale)}
                        </span>
                      )}
                      {dist.quantityLabel && <span>{dist.quantityLabel}</span>}
                    </div>

                    {dist.note && (
                      <p className="mt-2 text-xs leading-relaxed text-[var(--ohun-text-muted)]">
                        {dist.note}
                      </p>
                    )}

                    {dist.distributionType === 'percentage' && (
                      <p
                        className={`mt-1.5 text-[11px] font-medium ${
                          isOver ? 'text-[var(--ohun-danger)]' : 'text-[var(--ohun-text-soft)]'
                        }`}
                      >
                        {interpolate(t.allocationProgressLabel, {
                          total: Math.round(totalForAsset),
                          remaining: Math.max(0, Math.round(100 - totalForAsset)),
                        })}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                    {confStatus === 'confirmed' && (
                      <StatusBadge tone="success">
                        <FaCheckCircle className="h-3 w-3" aria-hidden />
                        {t.confirmationStatuses.confirmed}
                      </StatusBadge>
                    )}
                    {confStatus === 'pending' && (
                      <StatusBadge tone="info">
                        <FaClock className="h-3 w-3" aria-hidden />
                        {t.confirmationStatuses.pending}
                      </StatusBadge>
                    )}
                    {confStatus === 'disputed_question' && (
                      <StatusBadge tone="warning">
                        <FaExclamationCircle className="h-3 w-3" aria-hidden />
                        {t.confirmationStatuses.disputed_question}
                      </StatusBadge>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenProofs(dist.id)}
                      className="ohun-btn-secondary ohun-no-print inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                    >
                      <FaPaperclip className="h-3 w-3" aria-hidden />
                      {interpolate(t.proofsButton, { count: linkedProofs.length })}
                    </button>
                  </div>
                </div>

                {/* Confirmation comment & organizer reply display */}
                {(confirmation?.comment || confirmation?.organizerReply) && (
                  <div className="mt-4 space-y-2.5 border-t border-[var(--ohun-border)] pt-3.5">
                    {confirmation?.comment && (
                      <div
                        className={`rounded-xl border p-3 text-xs leading-relaxed ${
                          confStatus === 'disputed_question'
                            ? 'border-[var(--ohun-warning-border)] bg-[var(--ohun-warning-bg)] text-[var(--ohun-warning)]'
                            : 'border-[var(--ohun-success-border)] bg-[var(--ohun-success-bg)] text-[var(--ohun-success)]'
                        }`}
                      >
                        <p className="font-semibold">
                          {recipient?.fullName}
                          {confirmation.confirmedAt &&
                            ` · ${t.confirmedOn} ${formatDateTime(confirmation.confirmedAt, locale)}`}
                        </p>
                        <p className="mt-1">{confirmation.comment}</p>
                      </div>
                    )}

                    {confirmation?.organizerReply && (
                      <div className="ml-0 sm:ml-6 rounded-xl border border-[var(--ohun-border)] bg-[var(--ohun-surface)] p-3 text-xs leading-relaxed text-[var(--ohun-text)]">
                        <p className="font-semibold text-[var(--ohun-primary)]">
                          {t.organizerReplyLabel}
                          {confirmation.repliedAt &&
                            ` · ${formatDateTime(confirmation.repliedAt, locale)}`}
                        </p>
                        <p className="mt-1 text-[var(--ohun-text-muted)]">
                          {confirmation.organizerReply}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Action strip honoring RM-02 (no proxy confirmation) */}
                <div className="ohun-no-print mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ohun-border)] pt-3.5">
                  {isRecipientSelf ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActionTarget({ distributionId: dist.id, mode: 'confirm' });
                          setActionComment('');
                          setActionError(null);
                        }}
                        className="ohun-btn-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                      >
                        <FaCheckCircle className="h-3 w-3" aria-hidden />
                        {t.confirmAction}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActionTarget({ distributionId: dist.id, mode: 'dispute' });
                          setActionComment('');
                          setActionError(null);
                        }}
                        className="rounded-lg border border-[var(--ohun-warning-border)] bg-[var(--ohun-warning-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--ohun-warning)] transition hover:opacity-90"
                      >
                        <FaExclamationCircle className="mr-1.5 inline h-3 w-3" aria-hidden />
                        {t.disputeAction}
                      </button>
                    </div>
                  ) : (
                    <p className="flex items-center gap-1.5 text-[11px] text-[var(--ohun-text-soft)]">
                      <FaShieldAlt className="h-3 w-3 shrink-0 text-[var(--ohun-primary)]" aria-hidden />
                      <span>
                        {interpolate(
                          canManage ? t.heirOnlyNotice : t.heirSelfOnlyNotice,
                          { name: recipient?.fullName ?? '—' }
                        )}
                      </span>
                    </p>
                  )}

                  {canManage && confirmation && confStatus === 'disputed_question' && (
                    <button
                      type="button"
                      onClick={() => {
                        setReplyTargetId(confirmation.id);
                        setReplyText(confirmation.organizerReply ?? '');
                        setReplyError(null);
                      }}
                      className="ohun-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[var(--ohun-primary)]"
                    >
                      <FaReply className="h-3 w-3" aria-hidden />
                      {t.replyButton}
                    </button>
                  )}
                </div>

                {/* Inline Confirm / Dispute form */}
                {isActionOpen && (
                  <form
                    onSubmit={handleConfirmOrDispute}
                    className="mt-3 space-y-2.5 rounded-xl border border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] p-3.5"
                  >
                    {actionError && (
                      <p className="text-xs font-medium text-[var(--ohun-danger)]">
                        {actionError}
                      </p>
                    )}
                    <textarea
                      value={actionComment}
                      onChange={(e) => setActionComment(e.target.value)}
                      rows={2}
                      placeholder={
                        actionTarget.mode === 'confirm'
                          ? t.confirmPlaceholder
                          : t.disputePlaceholder
                      }
                      className="ohun-input w-full rounded-lg px-3 py-2 text-xs"
                      required={actionTarget.mode === 'dispute'}
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActionTarget(null)}
                        className="ohun-btn-secondary rounded-lg px-3 py-1.5 text-xs font-semibold"
                      >
                        {t.cancel}
                      </button>
                      <button
                        type="submit"
                        className={
                          actionTarget.mode === 'confirm'
                            ? 'ohun-btn-primary rounded-lg px-3.5 py-1.5 text-xs font-semibold'
                            : 'rounded-lg bg-[var(--ohun-warning)] px-3.5 py-1.5 text-xs font-semibold text-white'
                        }
                      >
                        {actionTarget.mode === 'confirm'
                          ? t.submitConfirm
                          : t.submitDispute}
                      </button>
                    </div>
                  </form>
                )}

                {/* Inline Organizer Reply form */}
                {isReplyOpen && (
                  <form
                    onSubmit={handleReplySubmit}
                    className="mt-3 space-y-2.5 rounded-xl border border-[var(--ohun-primary)]/40 bg-[var(--ohun-surface)] p-3.5"
                  >
                    {replyError && (
                      <p className="text-xs font-medium text-[var(--ohun-danger)]">
                        {replyError}
                      </p>
                    )}
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      rows={2}
                      placeholder={t.replyPlaceholder}
                      className="ohun-input w-full rounded-lg px-3 py-2 text-xs"
                      required
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setReplyTargetId(null)}
                        className="ohun-btn-secondary rounded-lg px-3 py-1.5 text-xs font-semibold"
                      >
                        {t.cancel}
                      </button>
                      <button
                        type="submit"
                        className="ohun-btn-primary rounded-lg px-3.5 py-1.5 text-xs font-semibold"
                      >
                        {t.sendReply}
                      </button>
                    </div>
                  </form>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Create distribution modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setCreateOpen(false)}
        >
          <div
            className="ohun-card max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h4 className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)]">
                {t.createModal.title}
              </h4>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="rounded-lg p-1.5 text-[var(--ohun-text-soft)] hover:bg-[var(--ohun-surface-muted)]"
              >
                <FaTimes className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                  {t.createModal.asset}
                </label>
                <select
                  value={assetId}
                  onChange={(e) => setAssetId(e.target.value)}
                  className="ohun-input w-full rounded-xl px-3 py-2 text-sm"
                  required
                >
                  {assignableAssets.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                  {t.createModal.recipient}
                </label>
                <select
                  value={recipientMemberId}
                  onChange={(e) => setRecipientMemberId(e.target.value)}
                  className="ohun-input w-full rounded-xl px-3 py-2 text-sm"
                  required
                >
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.fullName} — {m.relationship}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.createModal.type}
                  </label>
                  <select
                    value={distributionType}
                    onChange={(e) => setDistributionType(e.target.value as DistributionType)}
                    className="ohun-input w-full rounded-xl px-3 py-2 text-sm"
                  >
                    <option value="in_kind">{t.types.in_kind}</option>
                    <option value="percentage">{t.types.percentage}</option>
                    <option value="amount">{t.types.amount}</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.createModal.status}
                  </label>
                  <select
                    value={distStatus}
                    onChange={(e) => setDistStatus(e.target.value as DistributionStatus)}
                    className="ohun-input w-full rounded-xl px-3 py-2 text-sm"
                  >
                    <option value="planned">{t.statuses.planned}</option>
                    <option value="handed_over">{t.statuses.handed_over}</option>
                  </select>
                </div>
              </div>

              {distributionType === 'percentage' && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.createModal.percent}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="200"
                    value={sharePercent}
                    onChange={(e) => setSharePercent(e.target.value)}
                    className="ohun-input ohun-num w-full rounded-xl px-3.5 py-2 text-sm"
                    required
                  />
                  <p className="mt-1 text-[11px] text-[var(--ohun-text-soft)]">
                    {interpolate(t.createModal.remainingInfo, {
                      remaining: Math.round(remainingForSelected),
                    })}
                  </p>
                  {projectedTotal > 100 && (
                    <p className="mt-1.5 flex items-center gap-1.5 rounded-lg bg-[var(--ohun-danger-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--ohun-danger)]">
                      <FaExclamationTriangle className="h-3 w-3 shrink-0" aria-hidden />
                      {interpolate(t.createModal.exceedWarning, {
                        total: Math.round(projectedTotal),
                      })}
                    </p>
                  )}
                </div>
              )}

              {distributionType === 'amount' && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.createModal.amount} ({currency})
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="ohun-input ohun-num w-full rounded-xl px-3.5 py-2 text-sm"
                    required
                  />
                </div>
              )}

              {distributionType === 'in_kind' && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                    {t.createModal.quantityLabel}
                  </label>
                  <input
                    type="text"
                    value={quantityLabel}
                    onChange={(e) => setQuantityLabel(e.target.value)}
                    placeholder={t.createModal.quantityPlaceholder}
                    className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--ohun-text)]">
                  {t.createModal.note}
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder={t.createModal.notePlaceholder}
                  className="ohun-input w-full rounded-xl px-3.5 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="ohun-btn-secondary rounded-xl px-4 py-2 text-sm font-semibold"
                >
                  {t.createModal.cancel}
                </button>
                <button
                  type="submit"
                  className="ohun-btn-primary rounded-xl px-5 py-2 text-sm font-semibold"
                >
                  {t.createModal.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
