'use client';

import { useState } from 'react';
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaFileAlt,
  FaHistory,
  FaInfoCircle,
  FaList,
  FaPaperclip,
  FaShareAlt,
  FaUndo,
  FaUsers,
} from 'react-icons/fa';
import { OhunShell } from './OhunShell';
import { useOhunLocale } from './OhunLocaleContext';
import { RoleSwitcher } from './RoleSwitcher';
import { CaseSwitcher } from './CaseSwitcher';
import { CaseSummaryBar } from './CaseSummaryBar';
import { AssetTable } from './AssetTable';
import { AssetModal } from './AssetModal';
import { DistributionsPanel } from './DistributionsPanel';
import { ProofDrawer, ProofsContent } from './ProofDrawer';
import { ParticipantsPanel } from './ParticipantsPanel';
import { AuditLogPanel } from './AuditLogPanel';
import { ResetDemoDialog } from './ResetDemoDialog';
import { useOhunWorkspace } from '../hooks/useOhunWorkspace';
import { useOhunT } from '../i18n/useOhunT';
import type { EstateAsset } from '../types/ohun';

type WorkspaceTab = 'assets' | 'distributions' | 'proofs' | 'participants' | 'audit';

export function OhunDemoWorkspace() {
  const { locale } = useOhunLocale();
  const dict = useOhunT(locale).workspace;
  const ws = useOhunWorkspace(locale);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('assets');
  const [hideValues, setHideValues] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  // Asset modal state
  const [assetModalOpen, setAssetModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState<EstateAsset | null>(null);

  // Jump from asset row → create distribution modal
  const [distAssetId, setDistAssetId] = useState<string | null>(null);

  // Slide-over proof drawer for a specific distribution
  const [proofDrawerDistId, setProofDrawerDistId] = useState<string | null>(null);

  const tabs: Array<{ key: WorkspaceTab; label: string; icon: typeof FaList; count?: number }> = [
    { key: 'assets', label: dict.tabs.assets, icon: FaList, count: ws.activeAssets.length },
    {
      key: 'distributions',
      label: dict.tabs.distributions,
      icon: FaShareAlt,
      count: ws.activeDistributions.length,
    },
    { key: 'proofs', label: dict.tabs.proofs, icon: FaPaperclip, count: ws.activeProofs.length },
    {
      key: 'participants',
      label: dict.tabs.participants,
      icon: FaUsers,
      count: ws.activeMembers.length,
    },
    { key: 'audit', label: dict.tabs.audit, icon: FaHistory, count: ws.activeAuditLogs.length },
  ];

  return (
    <OhunShell activePage="demo">
      <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Demo mode banner + Reset button */}
        <div className="ohun-no-print flex flex-col gap-3 rounded-[2px] border border-[var(--ohun-border-strong)] border-l-4 border-l-[var(--ohun-accent)] bg-[var(--ohun-surface-muted)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ohun-text)]">
            <FaInfoCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ohun-accent)]"
              aria-hidden
            />
            <p>
              <strong className="font-bold">{dict.demoBannerTitle} :</strong>{' '}
              <span className="text-[var(--ohun-text-muted)]">{dict.demoBannerText}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => setResetOpen(true)}
            className="ohun-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold shrink-0"
          >
            <FaUndo className="h-3 w-3" aria-hidden />
            {dict.resetDemo}
          </button>
        </div>

        {/* Storage error alert if any */}
        {ws.errorMessage && (
          <div
            className="flex items-start gap-2.5 rounded-2xl border border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] px-4 py-3 text-xs font-medium text-[var(--ohun-danger)]"
            role="alert"
          >
            <FaExclamationTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>{ws.errorMessage}</span>
          </div>
        )}

        {ws.loading || !ws.activeCase || !ws.activeActorMember ? (
          <div className="ohun-card rounded-2xl p-12 text-center text-sm text-[var(--ohun-text-muted)]">
            <FaFileAlt className="mx-auto mb-3 h-6 w-6 text-[var(--ohun-primary)] opacity-60" aria-hidden />
            {dict.loading}
          </div>
        ) : (
          <>
            {/* Role switcher */}
            <div className="ohun-no-print">
              <RoleSwitcher
                locale={locale}
                activeRole={ws.activeRole}
                activeActor={ws.activeActorMember}
                onSelectRole={ws.switchRole}
              />
            </div>

            {/* Active case selector & New Family Dossier trigger */}
            <CaseSwitcher
              locale={locale}
              activeRole={ws.activeRole}
              cases={ws.visibleCases}
              activeCase={ws.activeCase}
              onSelectCase={ws.selectCase}
              onCreateCase={ws.createCase}
            />

            {/* KPI Summary with Hide/Show Monetary Values toggle */}
            <CaseSummaryBar
              locale={locale}
              currency={ws.activeCase.currency}
              hideValues={hideValues}
              onToggleValues={() => setHideValues((prev) => !prev)}
              summary={ws.summary}
            />

            {/* Tab navigation — archive folder tabs */}
            <div
              className="ohun-no-print flex items-end gap-1 overflow-x-auto border-b border-[var(--ohun-border-strong)] pt-1"
              role="tablist"
              aria-label="Ohun workspace sections"
            >
              {tabs.map(({ key, label, icon: Icon, count }) => {
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(key)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-t-[3px] border px-3.5 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? 'border-[var(--ohun-border-strong)] border-b-[var(--ohun-surface)] bg-[var(--ohun-surface)] text-[var(--ohun-primary)] shadow-none'
                        : 'border-transparent bg-[var(--ohun-surface-muted)]/60 text-[var(--ohun-text-muted)] hover:bg-[var(--ohun-surface-muted)] hover:text-[var(--ohun-text)]'
                    }`}
                    style={isActive ? { marginBottom: '-1px' } : undefined}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    <span>{label}</span>
                    {typeof count === 'number' && (
                      <span
                        className={`ohun-num rounded-[2px] border px-1.5 py-0.5 text-[10px] font-bold ${
                          isActive
                            ? 'border-[var(--ohun-primary)]/40 text-[var(--ohun-primary)]'
                            : 'border-[var(--ohun-border)] text-[var(--ohun-text-soft)]'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Content */}
            {activeTab === 'assets' && (
              <AssetTable
                locale={locale}
                activeRole={ws.activeRole}
                currency={ws.activeCase.currency}
                assets={ws.activeAssets}
                hideValues={hideValues}
                assetsWithConfirmedDistribution={ws.assetsWithConfirmedDistribution}
                onAdd={() => {
                  setEditingAsset(null);
                  setAssetModalOpen(true);
                }}
                onEdit={(asset) => {
                  setEditingAsset(asset);
                  setAssetModalOpen(true);
                }}
                onDelete={ws.deleteAsset}
                onDistribute={(assetId) => {
                  setDistAssetId(assetId);
                  setActiveTab('distributions');
                }}
              />
            )}

            {activeTab === 'distributions' && (
              <DistributionsPanel
                locale={locale}
                activeRole={ws.activeRole}
                activeActor={ws.activeActorMember}
                currency={ws.activeCase.currency}
                hideValues={hideValues}
                assets={ws.activeAssets}
                members={ws.activeMembers}
                distributions={ws.activeDistributions}
                proofs={ws.activeProofs}
                confirmations={ws.activeConfirmations}
                allocationTotalsByAsset={ws.allocationTotalsByAsset}
                initialAssetIdForCreate={distAssetId}
                onClearInitialAsset={() => setDistAssetId(null)}
                onCreateDistribution={ws.createDistribution}
                onOpenProofs={(distributionId) => setProofDrawerDistId(distributionId)}
                onSubmitConfirmation={ws.submitConfirmation}
                onReplyToDispute={ws.replyToDispute}
              />
            )}

            {activeTab === 'proofs' && (
              <ProofsContent
                locale={locale}
                activeRole={ws.activeRole}
                proofs={ws.activeProofs}
                distributions={ws.activeDistributions}
                assets={ws.activeAssets}
                members={ws.activeMembers}
                onAddProof={ws.addProof}
                onReviewProof={ws.reviewProof}
              />
            )}

            {activeTab === 'participants' && (
              <ParticipantsPanel
                locale={locale}
                activeRole={ws.activeRole}
                members={ws.activeMembers}
                onInvite={ws.inviteMember}
              />
            )}

            {activeTab === 'audit' && (
              <AuditLogPanel
                locale={locale}
                activeCase={ws.activeCase}
                logs={ws.activeAuditLogs}
                onExported={() => ws.showToast('success', dict.toasts.exported)}
              />
            )}
          </>
        )}
      </div>

      {/* Add / Edit Asset modal */}
      <AssetModal
        open={assetModalOpen}
        locale={locale}
        editingAsset={editingAsset}
        hasConfirmedDistribution={
          editingAsset ? ws.assetsWithConfirmedDistribution.has(editingAsset.id) : false
        }
        onClose={() => {
          setAssetModalOpen(false);
          setEditingAsset(null);
        }}
        onCreate={ws.createAsset}
        onUpdate={ws.updateAsset}
      />

      {/* Per-distribution Proofs slide-over drawer */}
      <ProofDrawer
        open={Boolean(proofDrawerDistId)}
        locale={locale}
        activeRole={ws.activeRole}
        distributionId={proofDrawerDistId}
        proofs={ws.activeProofs}
        distributions={ws.activeDistributions}
        assets={ws.activeAssets}
        members={ws.activeMembers}
        onAddProof={ws.addProof}
        onReviewProof={ws.reviewProof}
        onClose={() => setProofDrawerDistId(null)}
      />

      {/* Reset Demo confirmation dialog */}
      <ResetDemoDialog
        open={resetOpen}
        locale={locale}
        onConfirm={ws.resetDemo}
        onClose={() => setResetOpen(false)}
      />

      {/* Subtle toast feedback */}
      {ws.toast && (
        <div
          role="status"
          aria-live="polite"
          className={`ohun-no-print fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold shadow-lg ${
            ws.toast.tone === 'error'
              ? 'border-[var(--ohun-danger-border)] bg-[var(--ohun-danger-bg)] text-[var(--ohun-danger)]'
              : ws.toast.tone === 'success'
              ? 'border-[var(--ohun-success-border)] bg-[var(--ohun-success-bg)] text-[var(--ohun-success)]'
              : 'border-[var(--ohun-border-strong)] bg-[var(--ohun-surface)] text-[var(--ohun-text)]'
          }`}
        >
          {ws.toast.tone === 'error' ? (
            <FaExclamationTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden />
          ) : (
            <FaCheckCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
          )}
          <span>{ws.toast.message}</span>
        </div>
      )}
    </OhunShell>
  );
}
