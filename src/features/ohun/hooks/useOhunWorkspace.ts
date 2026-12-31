'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getOhunRepository } from '../services';
import { OhunRepositoryError } from '../services/repository';
import { resolveActiveActorMember } from '../utils/format';
import { interpolate, useOhunT } from '../i18n/useOhunT';
import type {
  ActorContext,
  AddProofInput,
  CreateAssetInput,
  CreateCaseInput,
  CreateDistributionInput,
  DemoRole,
  InviteMemberInput,
  OhunLocale,
  OhunWorkspaceState,
  ReplyToDisputeInput,
  ReviewProofInput,
  SubmitConfirmationInput,
  UpdateAssetInput,
} from '../types/ohun';

export type OhunToast = {
  id: number;
  tone: 'success' | 'error' | 'info';
  message: string;
};

export function useOhunWorkspace(locale: OhunLocale) {
  const dict = useOhunT(locale);
  const repository = useMemo(() => getOhunRepository(), []);
  const [state, setState] = useState<OhunWorkspaceState | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toast, setToast] = useState<OhunToast | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((tone: OhunToast['tone'], message: string) => {
    setToast({ id: Date.now(), tone, message });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3800);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    repository
      .loadState(locale)
      .then((loaded) => {
        if (!active) return;
        setState(loaded);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setErrorMessage(dict.workspace.storageError);
        setLoading(false);
      });
    return () => {
      active = false;
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [repository, locale, dict.workspace.storageError]);

  const handleRepoError = useCallback(
    (err: unknown) => {
      if (err instanceof OhunRepositoryError) {
        if (err.code === 'STORAGE_QUOTA') {
          showToast('error', dict.workspace.storageError);
          setErrorMessage(dict.workspace.storageError);
          return;
        }
        showToast('error', err.message);
        return;
      }
      showToast('error', dict.workspace.storageError);
    },
    [dict.workspace.storageError, showToast]
  );

  // Derived visible dossiers: Pro sees all dossiers; Family Organizer & Heir see family-managed dossiers
  const visibleCases = useMemo(() => {
    if (!state) return [];
    if (state.activeRole === 'pro_owner') return state.cases;
    return state.cases.filter((c) => c.managementMode === 'family');
  }, [state]);

  const activeCase = useMemo(() => {
    if (!state || visibleCases.length === 0) return null;
    return (
      visibleCases.find((c) => c.id === state.activeCaseId) ?? visibleCases[0] ?? null
    );
  }, [state, visibleCases]);

  const activeMembers = useMemo(() => {
    if (!state || !activeCase) return [];
    return state.members.filter((m) => m.caseId === activeCase.id);
  }, [state, activeCase]);

  const activeActorMember = useMemo(() => {
    if (!state || !activeCase) return null;
    return resolveActiveActorMember(state.members, activeCase.id, state.activeRole);
  }, [state, activeCase]);

  const activeActor = useMemo<ActorContext | null>(() => {
    if (!state || !activeActorMember) return null;
    return {
      role: state.activeRole,
      memberId: activeActorMember.id,
      name: activeActorMember.fullName,
    };
  }, [state, activeActorMember]);

  const activeAssets = useMemo(() => {
    if (!state || !activeCase) return [];
    return state.assets.filter((a) => a.caseId === activeCase.id);
  }, [state, activeCase]);

  const activeDistributions = useMemo(() => {
    if (!state || !activeCase) return [];
    return state.distributions.filter((d) => d.caseId === activeCase.id);
  }, [state, activeCase]);

  const activeProofs = useMemo(() => {
    if (!state || !activeCase) return [];
    return state.proofs.filter((p) => p.caseId === activeCase.id);
  }, [state, activeCase]);

  const activeConfirmations = useMemo(() => {
    if (!state || !activeCase) return [];
    return state.confirmations.filter((c) => c.caseId === activeCase.id);
  }, [state, activeCase]);

  const activeAuditLogs = useMemo(() => {
    if (!state || !activeCase) return [];
    return state.auditLogs.filter(
      (log) => log.caseId === activeCase.id || log.caseId === 'global'
    );
  }, [state, activeCase]);

  // Share percentage totals per asset (RM-04)
  const allocationTotalsByAsset = useMemo(() => {
    const totals: Record<string, number> = {};
    for (const dist of activeDistributions) {
      if (dist.status === 'cancelled') continue;
      if (dist.distributionType === 'percentage' && typeof dist.sharePercent === 'number') {
        totals[dist.assetId] = (totals[dist.assetId] ?? 0) + dist.sharePercent;
      }
    }
    return totals;
  }, [activeDistributions]);

  // Confirmed distribution IDs & asset IDs with confirmed distributions (RM-09)
  const assetsWithConfirmedDistribution = useMemo(() => {
    const confirmedDistIds = new Set(
      activeConfirmations.filter((c) => c.status === 'confirmed').map((c) => c.distributionId)
    );
    const assetIds = new Set<string>();
    for (const d of activeDistributions) {
      if (confirmedDistIds.has(d.id)) {
        assetIds.add(d.assetId);
      }
    }
    return assetIds;
  }, [activeConfirmations, activeDistributions]);

  const summary = useMemo(() => {
    let grossAssets = 0;
    let totalLiabilities = 0;
    let sentimentalCount = 0;

    for (const asset of activeAssets) {
      if (asset.isSentimental) sentimentalCount += 1;
      if (asset.estimatedValue !== null && Number.isFinite(asset.estimatedValue)) {
        if (asset.side === 'liability') totalLiabilities += asset.estimatedValue;
        else grossAssets += asset.estimatedValue;
      }
    }

    const verifiedProofs = activeProofs.filter((p) => p.status === 'verified').length;
    const confirmedCount = activeConfirmations.filter((c) => c.status === 'confirmed').length;
    const pendingCount = activeConfirmations.filter((c) => c.status === 'pending').length;
    const disputedCount = activeConfirmations.filter(
      (c) => c.status === 'disputed_question'
    ).length;

    return {
      grossAssets,
      totalLiabilities,
      netEstate: grossAssets - totalLiabilities,
      itemCount: activeAssets.length,
      sentimentalCount,
      proofCount: activeProofs.length,
      verifiedProofs,
      confirmedCount,
      pendingCount,
      disputedCount,
    };
  }, [activeAssets, activeProofs, activeConfirmations]);

  const switchRole = useCallback(
    async (role: DemoRole) => {
      if (!state || !activeCase) return;
      const nextMember = resolveActiveActorMember(state.members, activeCase.id, role);
      try {
        const next = await repository.setActiveRole(role, {
          role,
          memberId: nextMember.id,
          name: nextMember.fullName,
        });
        setState(next);
        showToast(
          'info',
          interpolate(dict.workspace.toasts.roleSwitched, {
            role: dict.workspace.roles[role].label,
          })
        );
      } catch (err) {
        handleRepoError(err);
      }
    },
    [state, activeCase, repository, dict.workspace, showToast, handleRepoError]
  );

  const selectCase = useCallback(
    async (caseId: string) => {
      try {
        const next = await repository.setActiveCase(caseId);
        setState(next);
      } catch (err) {
        handleRepoError(err);
      }
    },
    [repository, handleRepoError]
  );

  const createCase = useCallback(
    async (input: CreateCaseInput): Promise<boolean> => {
      if (!activeActor) return false;
      try {
        const { state: next } = await repository.createCase(input, activeActor);
        setState(next);
        showToast(
          'success',
          interpolate(dict.workspace.toasts.caseCreated, { title: input.title })
        );
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, repository, dict.workspace.toasts.caseCreated, showToast, handleRepoError]
  );

  const inviteMember = useCallback(
    async (input: Omit<InviteMemberInput, 'caseId'>): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.inviteMember(
          { ...input, caseId: activeCase.id },
          activeActor
        );
        setState(next);
        showToast(
          'success',
          interpolate(dict.workspace.toasts.memberInvited, { name: input.fullName })
        );
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts.memberInvited, showToast, handleRepoError]
  );

  const createAsset = useCallback(
    async (input: Omit<CreateAssetInput, 'caseId'>): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.createAsset(
          { ...input, caseId: activeCase.id },
          activeActor
        );
        setState(next);
        showToast('success', dict.workspace.toasts.assetCreated);
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts.assetCreated, showToast, handleRepoError]
  );

  const updateAsset = useCallback(
    async (input: Omit<UpdateAssetInput, 'caseId'>): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.updateAsset(
          { ...input, caseId: activeCase.id },
          activeActor
        );
        setState(next);
        showToast('success', dict.workspace.toasts.assetUpdated);
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts.assetUpdated, showToast, handleRepoError]
  );

  const deleteAsset = useCallback(
    async (assetId: string): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.deleteAsset(activeCase.id, assetId, activeActor);
        setState(next);
        showToast('success', dict.workspace.toasts.assetDeleted);
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts.assetDeleted, showToast, handleRepoError]
  );

  const createDistribution = useCallback(
    async (input: Omit<CreateDistributionInput, 'caseId'>): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.createDistribution(
          { ...input, caseId: activeCase.id },
          activeActor
        );
        setState(next);
        showToast('success', dict.workspace.toasts.distributionCreated);
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts.distributionCreated, showToast, handleRepoError]
  );

  const addProof = useCallback(
    async (input: Omit<AddProofInput, 'caseId'>): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.addProof(
          { ...input, caseId: activeCase.id },
          activeActor
        );
        setState(next);
        showToast('success', dict.workspace.toasts.proofAdded);
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts.proofAdded, showToast, handleRepoError]
  );

  const reviewProof = useCallback(
    async (input: Omit<ReviewProofInput, 'caseId'>): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.reviewProof(
          { ...input, caseId: activeCase.id },
          activeActor
        );
        setState(next);
        showToast('success', dict.workspace.toasts.proofReviewed);
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts.proofReviewed, showToast, handleRepoError]
  );

  const submitConfirmation = useCallback(
    async (input: Omit<SubmitConfirmationInput, 'caseId'>): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.submitConfirmation(
          { ...input, caseId: activeCase.id },
          activeActor
        );
        setState(next);
        showToast(
          'success',
          input.status === 'confirmed'
            ? dict.workspace.toasts.confirmationSaved
            : dict.workspace.toasts.disputeSaved
        );
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts, showToast, handleRepoError]
  );

  const replyToDispute = useCallback(
    async (input: Omit<ReplyToDisputeInput, 'caseId'>): Promise<boolean> => {
      if (!activeActor || !activeCase) return false;
      try {
        const next = await repository.replyToDispute(
          { ...input, caseId: activeCase.id },
          activeActor
        );
        setState(next);
        showToast('success', dict.workspace.toasts.replySaved);
        return true;
      } catch (err) {
        handleRepoError(err);
        return false;
      }
    },
    [activeActor, activeCase, repository, dict.workspace.toasts.replySaved, showToast, handleRepoError]
  );

  const resetDemo = useCallback(async () => {
    try {
      const next = await repository.resetDemoData(locale);
      setState(next);
      setErrorMessage(null);
      showToast('info', dict.workspace.toasts.demoReset);
    } catch (err) {
      handleRepoError(err);
    }
  }, [repository, locale, dict.workspace.toasts.demoReset, showToast, handleRepoError]);

  return {
    state,
    loading,
    errorMessage,
    toast,
    showToast,
    activeRole: state?.activeRole ?? 'family_owner',
    visibleCases,
    activeCase,
    activeMembers,
    activeActorMember,
    activeActor,
    activeAssets,
    activeDistributions,
    activeProofs,
    activeConfirmations,
    activeAuditLogs,
    allocationTotalsByAsset,
    assetsWithConfirmedDistribution,
    summary,
    switchRole,
    selectCase,
    createCase,
    inviteMember,
    createAsset,
    updateAsset,
    deleteAsset,
    createDistribution,
    addProof,
    reviewProof,
    submitConfirmation,
    replyToDispute,
    resetDemo,
  };
}
