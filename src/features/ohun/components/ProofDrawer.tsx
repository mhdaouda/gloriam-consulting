'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FaCheckCircle,
  FaCloudUploadAlt,
  FaExclamationCircle,
  FaFilePdf,
  FaImage,
  FaPlus,
  FaReceipt,
  FaTimes,
  FaTimesCircle,
} from 'react-icons/fa';
import { StatusBadge } from './StatusBadge';
import { prepareProofFile } from '../services/filePreviewAdapter';
import { formatDateTime, formatFileSize } from '../utils/format';
import { useOhunT } from '../i18n/useOhunT';
import type {
  AddProofInput,
  CaseMember,
  DemoRole,
  Distribution,
  EstateAsset,
  OhunLocale,
  ProofDocument,
  ProofStatus,
  ProofType,
  ReviewProofInput,
} from '../types/ohun';

type ProofsContentProps = {
  locale: OhunLocale;
  activeRole: DemoRole;
  distributionId?: string | null;
  proofs: ProofDocument[];
  distributions: Distribution[];
  assets: EstateAsset[];
  members: CaseMember[];
  onAddProof: (input: Omit<AddProofInput, 'caseId'>) => Promise<boolean>;
  onReviewProof: (input: Omit<ReviewProofInput, 'caseId'>) => Promise<boolean>;
  onClose?: () => void;
  isDrawer?: boolean;
};

export function ProofsContent({
  locale,
  activeRole,
  distributionId = null,
  proofs,
  distributions,
  assets,
  members,
  onAddProof,
  onReviewProof,
  onClose,
  isDrawer = false,
}: ProofsContentProps) {
  const t = useOhunT(locale).workspace.proofs;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [showUpload, setShowUpload] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [proofType, setProofType] = useState<ProofType>('receipt');
  const [linkedDistId, setLinkedDistId] = useState<string>(distributionId ?? '');
  const [note, setNote] = useState('');
  const [fileMeta, setFileMeta] = useState<{
    fileName: string;
    mimeType: string;
    fileSizeBytes: number;
    previewDataUrl?: string;
    compressed?: boolean;
  }>({
    fileName: 'recepisse-demo.pdf',
    mimeType: 'application/pdf',
    fileSizeBytes: 184320,
  });
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Review state
  const [reviewing, setReviewing] = useState<{
    proofId: string;
    status: Exclude<ProofStatus, 'submitted'>;
  } | null>(null);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState<string | null>(null);

  const canReview = activeRole === 'pro_owner' || activeRole === 'family_owner';

  useEffect(() => {
    setLinkedDistId(distributionId ?? '');
  }, [distributionId]);

  const visibleProofs = useMemo(() => {
    if (!distributionId) return proofs;
    return proofs.filter((p) => p.distributionId === distributionId);
  }, [proofs, distributionId]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    const prepared = await prepareProofFile(file);
    if (!prepared.ok) {
      setUploadError(
        prepared.errorCode === 'FILE_TOO_LARGE'
          ? t.uploadForm.fileTooLarge
          : t.uploadForm.fileTypeUnsupported
      );
      return;
    }
    setFileMeta({
      fileName: prepared.fileName,
      mimeType: prepared.mimeType,
      fileSizeBytes: prepared.fileSizeBytes,
      previewDataUrl: prepared.previewDataUrl,
      compressed: prepared.compressed,
    });
    if (!docTitle.trim()) {
      setDocTitle(file.name.replace(/\.[^.]+$/, ''));
    }
    if (prepared.mimeType.startsWith('image/')) {
      setProofType('photo');
    } else if (prepared.mimeType === 'application/pdf') {
      setProofType('pdf');
    }
  };

  const applyTemplate = (kind: 'receipt' | 'photo' | 'attestation') => {
    setUploadError(null);
    if (kind === 'receipt') {
      setProofType('receipt');
      setDocTitle(t.uploadForm.templateReceipt);
      setFileMeta({
        fileName: 'recepisse-remise-fictif.pdf',
        mimeType: 'application/pdf',
        fileSizeBytes: 214500,
      });
    } else if (kind === 'photo') {
      setProofType('photo');
      setDocTitle(t.uploadForm.templatePhoto);
      setFileMeta({
        fileName: 'photo-inventaire-fictive.jpg',
        mimeType: 'image/jpeg',
        fileSizeBytes: 540200,
      });
    } else {
      setProofType('attestation');
      setDocTitle(t.uploadForm.templateAttestation);
      setFileMeta({
        fileName: 'attestation-estimation.pdf',
        mimeType: 'application/pdf',
        fileSizeBytes: 192800,
      });
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim()) {
      setUploadError(t.uploadForm.requiredError);
      return;
    }
    setUploadError(null);
    const selectedDist = distributions.find((d) => d.id === linkedDistId);
    const ok = await onAddProof({
      title: docTitle,
      proofType,
      distributionId: linkedDistId || undefined,
      assetId: selectedDist?.assetId,
      fileName: fileMeta.fileName,
      mimeType: fileMeta.mimeType,
      fileSizeBytes: fileMeta.fileSizeBytes,
      previewDataUrl: fileMeta.previewDataUrl,
      note,
    });
    if (ok) {
      setDocTitle('');
      setNote('');
      setShowUpload(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewing) return;
    if (
      (reviewing.status === 'rejected' || reviewing.status === 'needs_info') &&
      !reviewComment.trim()
    ) {
      setReviewError(t.review.commentRequired);
      return;
    }
    setReviewError(null);
    const ok = await onReviewProof({
      proofId: reviewing.proofId,
      status: reviewing.status,
      comment: reviewComment,
    });
    if (ok) {
      setReviewing(null);
      setReviewComment('');
    }
  };

  const statusTone = (status: ProofStatus) => {
    if (status === 'verified') return 'success' as const;
    if (status === 'needs_info') return 'warning' as const;
    if (status === 'rejected') return 'danger' as const;
    return 'info' as const;
  };

  const proofIcon = (type: ProofType) => {
    if (type === 'photo') return <FaImage className="h-4 w-4 text-[var(--ohun-accent)]" aria-hidden />;
    if (type === 'receipt') return <FaReceipt className="h-4 w-4 text-[var(--ohun-primary)]" aria-hidden />;
    return <FaFilePdf className="h-4 w-4 text-[var(--ohun-danger)]" aria-hidden />;
  };

  return (
    <div className={isDrawer ? 'flex h-full flex-col' : 'ohun-card rounded-2xl p-4 sm:p-6'}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="ohun-serif text-2xl font-semibold text-[var(--ohun-text)]">
            {isDrawer
              ? distributionId
                ? t.drawerTitle
                : t.drawerAllTitle
              : t.title}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--ohun-text-muted)]">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0 ohun-no-print">
          <button
            type="button"
            onClick={() => setShowUpload((prev) => !prev)}
            className="ohun-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            <FaPlus className="h-3 w-3" aria-hidden />
            {t.add}
          </button>
          {isDrawer && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="rounded-lg p-2 text-[var(--ohun-text-soft)] hover:bg-[var(--ohun-surface-muted)]"
            >
              <FaTimes className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      </div>

      {/* Simulated upload form */}
      {showUpload && (
        <form
          onSubmit={handleUploadSubmit}
          className="mt-5 space-y-4 rounded-2xl border border-[var(--ohun-border-strong)] bg-[var(--ohun-surface-muted)]/60 p-4"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--ohun-text)]">
            {t.uploadForm.title}
          </p>

          {uploadError && (
            <p className="rounded-xl border border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] px-3 py-2 text-xs font-medium text-[var(--ohun-danger)]">
              {uploadError}
            </p>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ohun-text)]">
                {t.uploadForm.docTitle} *
              </label>
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                placeholder={t.uploadForm.docTitlePlaceholder}
                className="ohun-input w-full rounded-xl px-3 py-2 text-xs"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ohun-text)]">
                {t.uploadForm.proofType}
              </label>
              <select
                value={proofType}
                onChange={(e) => setProofType(e.target.value as ProofType)}
                className="ohun-input w-full rounded-xl px-3 py-2 text-xs"
              >
                {(['photo', 'pdf', 'receipt', 'attestation', 'note'] as const).map((pt) => (
                  <option key={pt} value={pt}>
                    {t.types[pt]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!distributionId && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ohun-text)]">
                {t.uploadForm.distribution}
              </label>
              <select
                value={linkedDistId}
                onChange={(e) => setLinkedDistId(e.target.value)}
                className="ohun-input w-full rounded-xl px-3 py-2 text-xs"
              >
                <option value="">{t.uploadForm.noDistribution}</option>
                {distributions.map((d) => {
                  const asset = assets.find((a) => a.id === d.assetId);
                  const member = members.find((m) => m.id === d.recipientMemberId);
                  return (
                    <option key={d.id} value={d.id}>
                      {asset?.title ?? d.id} → {member?.fullName ?? '—'}
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          {/* File picker + quick templates */}
          <div className="space-y-2.5 rounded-xl border border-dashed border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs">
                <p className="font-semibold text-[var(--ohun-text)]">
                  {t.uploadForm.fileLabel}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--ohun-text-soft)]">
                  {t.uploadForm.fileReady}{' '}
                  <strong className="text-[var(--ohun-text)]">{fileMeta.fileName}</strong> (
                  {formatFileSize(fileMeta.fileSizeBytes)})
                  {fileMeta.compressed && ` · ${t.uploadForm.previewCompressed}`}
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf,.txt,image/jpeg,image/png,image/webp,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="ohun-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                <FaCloudUploadAlt className="h-3.5 w-3.5" aria-hidden />
                {t.uploadForm.pickFile}
              </button>
            </div>

            {fileMeta.previewDataUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={fileMeta.previewDataUrl}
                alt={fileMeta.fileName}
                className="h-24 w-auto rounded-lg border border-[var(--ohun-border)] object-cover"
              />
            )}

            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-[var(--ohun-text-soft)]">
              <span>{t.uploadForm.quickTemplates}</span>
              <button
                type="button"
                onClick={() => applyTemplate('receipt')}
                className="rounded-md border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)] px-2 py-0.5 font-medium text-[var(--ohun-text)] hover:border-[var(--ohun-primary)]"
              >
                {t.uploadForm.templateReceipt}
              </button>
              <button
                type="button"
                onClick={() => applyTemplate('photo')}
                className="rounded-md border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)] px-2 py-0.5 font-medium text-[var(--ohun-text)] hover:border-[var(--ohun-primary)]"
              >
                {t.uploadForm.templatePhoto}
              </button>
              <button
                type="button"
                onClick={() => applyTemplate('attestation')}
                className="rounded-md border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)] px-2 py-0.5 font-medium text-[var(--ohun-text)] hover:border-[var(--ohun-primary)]"
              >
                {t.uploadForm.templateAttestation}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--ohun-text)]">
              {t.uploadForm.note}
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder={t.uploadForm.notePlaceholder}
              className="ohun-input w-full rounded-xl px-3 py-2 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowUpload(false)}
              className="ohun-btn-secondary rounded-lg px-3.5 py-1.5 text-xs font-semibold"
            >
              {t.review.cancel}
            </button>
            <button
              type="submit"
              className="ohun-btn-primary rounded-lg px-4 py-1.5 text-xs font-semibold"
            >
              {t.uploadForm.submit}
            </button>
          </div>
        </form>
      )}

      {/* Proof list */}
      <div className={`mt-5 space-y-3 ${isDrawer ? 'flex-1 overflow-y-auto pr-1' : ''}`}>
        {visibleProofs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--ohun-border-strong)] py-10 text-center text-sm text-[var(--ohun-text-muted)]">
            {t.empty}
          </div>
        ) : (
          visibleProofs.map((proof) => {
            const uploader = members.find((m) => m.id === proof.uploadedByMemberId);
            const reviewer = members.find((m) => m.id === proof.reviewedByMemberId);
            const asset = assets.find((a) => a.id === proof.assetId);
            const isReviewingThis = reviewing?.proofId === proof.id;

            return (
              <article
                key={proof.id}
                className="rounded-2xl border border-[var(--ohun-border)] bg-[var(--ohun-surface-muted)]/40 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--ohun-surface)] border border-[var(--ohun-border)]">
                      {proofIcon(proof.proofType)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--ohun-text)]">
                        {proof.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--ohun-text-soft)]">
                        {proof.fileName} · {formatFileSize(proof.fileSizeBytes)} ·{' '}
                        {t.types[proof.proofType]}
                      </p>
                      {asset && (
                        <p className="mt-1 text-[11px] text-[var(--ohun-text-muted)]">
                          {t.linkedTo}{' '}
                          <span className="font-semibold text-[var(--ohun-text)]">
                            {asset.title}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                  <StatusBadge tone={statusTone(proof.status)}>
                    {t.statuses[proof.status]}
                  </StatusBadge>
                </div>

                {proof.previewDataUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={proof.previewDataUrl}
                    alt={proof.title}
                    className="mt-3 max-h-44 rounded-xl border border-[var(--ohun-border)] object-cover"
                  />
                )}

                {proof.note && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--ohun-text-muted)]">
                    {proof.note}
                  </p>
                )}

                <p className="mt-2 text-[11px] text-[var(--ohun-text-soft)]">
                  {t.uploadedBy} {uploader?.fullName ?? '—'} ·{' '}
                  {formatDateTime(proof.createdAt, locale)}
                </p>

                {proof.reviewComment && (
                  <div className="mt-2.5 rounded-xl border border-[var(--ohun-border)] bg-[var(--ohun-surface)] px-3 py-2 text-xs text-[var(--ohun-text-muted)]">
                    <span className="font-semibold text-[var(--ohun-text)]">
                      {t.reviewedBy} {reviewer?.fullName ?? '—'}
                      {proof.reviewedAt ? ` · ${formatDateTime(proof.reviewedAt, locale)}` : ''} :
                    </span>{' '}
                    {proof.reviewComment}
                  </div>
                )}

                {canReview && (
                  <div className="ohun-no-print mt-3 flex flex-wrap gap-2 border-t border-[var(--ohun-border)] pt-3">
                    <button
                      type="button"
                      onClick={() => onReviewProof({ proofId: proof.id, status: 'verified' })}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--ohun-success-border)] bg-[var(--ohun-success-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--ohun-success)] hover:opacity-90"
                    >
                      <FaCheckCircle className="h-3 w-3" aria-hidden />
                      {t.review.verify}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReviewing({ proofId: proof.id, status: 'needs_info' });
                        setReviewComment('');
                        setReviewError(null);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--ohun-warning-border)] bg-[var(--ohun-warning-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--ohun-warning)] hover:opacity-90"
                    >
                      <FaExclamationCircle className="h-3 w-3" aria-hidden />
                      {t.review.needsInfo}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReviewing({ proofId: proof.id, status: 'rejected' });
                        setReviewComment('');
                        setReviewError(null);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--ohun-danger)] hover:opacity-90"
                    >
                      <FaTimesCircle className="h-3 w-3" aria-hidden />
                      {t.review.reject}
                    </button>
                  </div>
                )}

                {isReviewingThis && (
                  <form
                    onSubmit={handleReviewSubmit}
                    className="mt-3 space-y-2 rounded-xl border border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] p-3"
                  >
                    {reviewError && (
                      <p className="text-xs font-medium text-[var(--ohun-danger)]">
                        {reviewError}
                      </p>
                    )}
                    <textarea
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      rows={2}
                      placeholder={t.review.commentPlaceholder}
                      className="ohun-input w-full rounded-lg px-3 py-2 text-xs"
                      required
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setReviewing(null)}
                        className="ohun-btn-secondary rounded-lg px-3 py-1 text-xs font-semibold"
                      >
                        {t.review.cancel}
                      </button>
                      <button
                        type="submit"
                        className="ohun-btn-primary rounded-lg px-3 py-1 text-xs font-semibold"
                      >
                        {t.review.confirmReview}
                      </button>
                    </div>
                  </form>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

export function ProofDrawer({
  open,
  onClose,
  ...rest
}: ProofsContentProps & { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="ohun-scope h-full w-full max-w-xl border-l border-[var(--ohun-border)] bg-[var(--ohun-bg)] p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <ProofsContent {...rest} onClose={onClose} isDrawer />
      </div>
    </div>
  );
}
