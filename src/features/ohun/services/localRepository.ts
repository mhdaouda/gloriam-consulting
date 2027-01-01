import { createMockSeed, OHUN_SCHEMA_VERSION } from '../data/mockSeed';
import { generateId } from '../utils/format';
import { OhunRepositoryError, type OhunRepository } from './repository';
import type {
  ActorContext,
  AddProofInput,
  AuditAction,
  AuditLogEntry,
  CreateAssetInput,
  CreateCaseInput,
  CreateDistributionInput,
  DemoRole,
  EstateAsset,
  EstateCase,
  InviteMemberInput,
  OhunLocale,
  OhunWorkspaceState,
  ReplyToDisputeInput,
  ReviewProofInput,
  SubmitConfirmationInput,
  UpdateAssetInput,
} from '../types/ohun';

const STORAGE_KEY = 'ohun-demo-workspace-v1';

function readStorage(locale: OhunLocale): OhunWorkspaceState {
  if (typeof window === 'undefined') {
    return createMockSeed(locale);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createMockSeed(locale);
      writeStorage(seed);
      return seed;
    }
    const parsed = JSON.parse(raw) as Partial<OhunWorkspaceState>;
    if (
      parsed.schemaVersion !== OHUN_SCHEMA_VERSION ||
      !Array.isArray(parsed.cases) ||
      parsed.cases.length === 0
    ) {
      const seed = createMockSeed(locale);
      writeStorage(seed);
      return seed;
    }
    return parsed as OhunWorkspaceState;
  } catch {
    return createMockSeed(locale);
  }
}

function writeStorage(state: OhunWorkspaceState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    throw new OhunRepositoryError(
      'STORAGE_QUOTA',
      'LocalStorage quota exceeded or storage unavailable.'
    );
  }
}

function appendAudit(
  state: OhunWorkspaceState,
  caseId: string | 'global',
  actor: ActorContext,
  action: AuditAction,
  entityType: AuditLogEntry['entityType'],
  summary: string,
  entityId?: string,
  metadata?: AuditLogEntry['metadata']
): AuditLogEntry[] {
  const entry: AuditLogEntry = {
    id: generateId('log'),
    caseId,
    actorMemberId: actor.memberId,
    actorName: actor.name,
    actorRole: actor.role,
    action,
    entityType,
    entityId,
    summary,
    metadata,
    createdAt: new Date().toISOString(),
  };
  return [entry, ...state.auditLogs];
}

function cloneAndTouchCase(
  cases: EstateCase[],
  caseId: string,
  now: string
): EstateCase[] {
  return cases.map((c) => (c.id === caseId ? { ...c, updatedAt: now } : c));
}

export class LocalOhunRepository implements OhunRepository {
  private lastLocale: OhunLocale = 'fr';

  private read(): OhunWorkspaceState {
    return readStorage(this.lastLocale);
  }

  private commit(next: OhunWorkspaceState): OhunWorkspaceState {
    writeStorage(next);
    return next;
  }

  async loadState(locale: OhunLocale): Promise<OhunWorkspaceState> {
    this.lastLocale = locale;
    return readStorage(locale);
  }

  async setActiveRole(role: DemoRole, actor: ActorContext): Promise<OhunWorkspaceState> {
    const state = this.read();
    const roleLabel =
      role === 'pro_owner'
        ? 'Professionnel'
        : role === 'family_owner'
        ? 'Particulier Organisateur'
        : 'Héritier / Proche';

    // When leaving Pro view while inspecting a strictly pro dossier without family access, switch smoothly to a family dossier
    let nextCaseId = state.activeCaseId;
    if (role !== 'pro_owner') {
      const currentCase = state.cases.find((c) => c.id === state.activeCaseId);
      if (currentCase?.managementMode === 'pro') {
        const familyFallback = state.cases.find((c) => c.managementMode === 'family');
        if (familyFallback) nextCaseId = familyFallback.id;
      }
    }

    const next: OhunWorkspaceState = {
      ...state,
      activeRole: role,
      activeCaseId: nextCaseId,
      auditLogs: appendAudit(
        state,
        nextCaseId,
        { ...actor, role },
        'role.switched',
        'system',
        `Switched demo view to ${roleLabel}`,
        undefined,
        { role }
      ),
    };
    return this.commit(next);
  }

  async setActiveCase(caseId: string): Promise<OhunWorkspaceState> {
    const state = this.read();
    if (!state.cases.some((c) => c.id === caseId)) {
      throw new OhunRepositoryError('NOT_FOUND', 'Case not found');
    }
    const next: OhunWorkspaceState = {
      ...state,
      activeCaseId: caseId,
    };
    return this.commit(next);
  }

  async createCase(
    input: CreateCaseInput,
    actor: ActorContext
  ): Promise<{ state: OhunWorkspaceState; caseId: string }> {
    const title = input.title.trim();
    const deceased = input.deceasedFullName.trim();
    const organizer = input.organizerName.trim();
    if (!title || !deceased || !organizer) {
      throw new OhunRepositoryError('VALIDATION_ERROR', 'Required case fields missing.');
    }

    const state = this.read();
    const now = new Date().toISOString();
    const caseId = generateId('case');
    const organizerMemberId = generateId('mem');
    const refNumber = String(state.cases.length + 1).padStart(3, '0');
    const reference = `OHUN-DEMO-${refNumber}`;

    const newCase: EstateCase = {
      id: caseId,
      reference,
      title,
      deceasedFullName: deceased,
      dateOfPassing: input.dateOfPassing || now.slice(0, 10),
      managementMode: input.managementMode,
      status: 'active',
      currency: input.currency,
      location: input.location.trim() || 'France',
      notes: input.notes.trim(),
      createdByMemberId: organizerMemberId,
      createdAt: now,
      updatedAt: now,
    };

    const organizerRole = input.managementMode === 'pro' ? 'pro_owner' : 'family_owner';
    const next: OhunWorkspaceState = {
      ...state,
      activeCaseId: caseId,
      cases: [newCase, ...state.cases],
      members: [
        ...state.members,
        {
          id: organizerMemberId,
          caseId,
          fullName: organizer,
          email: `${organizer.toLowerCase().replace(/[^a-z0-9]+/g, '.')}@demo.example`,
          role: organizerRole,
          relationship: input.organizerRelationship.trim() || 'Organisateur',
          joinedAt: now,
        },
      ],
      auditLogs: appendAudit(
        state,
        caseId,
        actor,
        'case.created',
        'case',
        `Created ${input.managementMode} dossier ${reference} (${title})`,
        caseId,
        { mode: input.managementMode }
      ),
    };
    return { state: this.commit(next), caseId };
  }

  async inviteMember(input: InviteMemberInput, actor: ActorContext): Promise<OhunWorkspaceState> {
    const fullName = input.fullName.trim();
    const email = input.email.trim();
    if (!fullName || !email) {
      throw new OhunRepositoryError('VALIDATION_ERROR', 'Name and email are required.');
    }

    const state = this.read();
    const now = new Date().toISOString();
    const memberId = generateId('mem');

    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, input.caseId, now),
      members: [
        ...state.members,
        {
          id: memberId,
          caseId: input.caseId,
          fullName,
          email,
          role: input.role,
          relationship: input.relationship.trim() || 'Proche',
          joinedAt: now,
        },
      ],
      auditLogs: appendAudit(
        state,
        input.caseId,
        actor,
        'member.invited',
        'member',
        `Added participant ${fullName} (${input.role})`,
        memberId
      ),
    };
    return this.commit(next);
  }

  async createAsset(input: CreateAssetInput, actor: ActorContext): Promise<OhunWorkspaceState> {
    const title = input.title.trim();
    if (!title) {
      throw new OhunRepositoryError('VALIDATION_ERROR', 'Asset title is required.');
    }
    const state = this.read();
    const now = new Date().toISOString();
    const assetId = generateId('ast');

    const asset: EstateAsset = {
      id: assetId,
      caseId: input.caseId,
      title,
      category: input.category,
      side: input.side,
      estimatedValue:
        input.estimatedValue !== null && Number.isFinite(input.estimatedValue)
          ? Math.max(0, input.estimatedValue)
          : null,
      isSentimental: input.isSentimental,
      location: input.location.trim(),
      condition: input.condition.trim(),
      description: input.description.trim(),
      createdAt: now,
      updatedAt: now,
    };

    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, input.caseId, now),
      assets: [asset, ...state.assets],
      auditLogs: appendAudit(
        state,
        input.caseId,
        actor,
        'asset.created',
        'asset',
        `Added ${input.side} "${title}"`,
        assetId,
        { category: input.category, side: input.side }
      ),
    };
    return this.commit(next);
  }

  async updateAsset(input: UpdateAssetInput, actor: ActorContext): Promise<OhunWorkspaceState> {
    const state = this.read();
    const existing = state.assets.find((a) => a.id === input.id && a.caseId === input.caseId);
    if (!existing) {
      throw new OhunRepositoryError('NOT_FOUND', 'Asset not found.');
    }

    const now = new Date().toISOString();
    const updated: EstateAsset = {
      ...existing,
      title: input.title !== undefined ? input.title.trim() || existing.title : existing.title,
      category: input.category ?? existing.category,
      side: input.side ?? existing.side,
      estimatedValue:
        input.estimatedValue !== undefined
          ? input.estimatedValue !== null && Number.isFinite(input.estimatedValue)
            ? Math.max(0, input.estimatedValue)
            : null
          : existing.estimatedValue,
      isSentimental: input.isSentimental ?? existing.isSentimental,
      location: input.location !== undefined ? input.location.trim() : existing.location,
      condition: input.condition !== undefined ? input.condition.trim() : existing.condition,
      description:
        input.description !== undefined ? input.description.trim() : existing.description,
      updatedAt: now,
    };

    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, input.caseId, now),
      assets: state.assets.map((a) => (a.id === input.id ? updated : a)),
      auditLogs: appendAudit(
        state,
        input.caseId,
        actor,
        'asset.updated',
        'asset',
        `Updated "${updated.title}"`,
        updated.id
      ),
    };
    return this.commit(next);
  }

  async deleteAsset(
    caseId: string,
    assetId: string,
    actor: ActorContext
  ): Promise<OhunWorkspaceState> {
    const state = this.read();
    const asset = state.assets.find((a) => a.id === assetId && a.caseId === caseId);
    if (!asset) {
      throw new OhunRepositoryError('NOT_FOUND', 'Asset not found.');
    }

    // RM-09: Block deletion if any distribution linked to this asset is already confirmed
    const linkedDistributionIds = new Set(
      state.distributions
        .filter((d) => d.caseId === caseId && d.assetId === assetId)
        .map((d) => d.id)
    );
    const hasConfirmed = state.confirmations.some(
      (c) => linkedDistributionIds.has(c.distributionId) && c.status === 'confirmed'
    );
    if (hasConfirmed) {
      throw new OhunRepositoryError(
        'RM09_CONFIRMED_DISTRIBUTION',
        'Cannot delete an asset with a confirmed distribution.'
      );
    }

    const now = new Date().toISOString();
    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, caseId, now),
      assets: state.assets.filter((a) => a.id !== assetId),
      distributions: state.distributions.filter((d) => !linkedDistributionIds.has(d.id)),
      confirmations: state.confirmations.filter((c) => !linkedDistributionIds.has(c.distributionId)),
      proofs: state.proofs.filter(
        (p) =>
          p.assetId !== assetId &&
          !(p.distributionId && linkedDistributionIds.has(p.distributionId))
      ),
      auditLogs: appendAudit(
        state,
        caseId,
        actor,
        'asset.deleted',
        'asset',
        `Removed "${asset.title}" from inventory`,
        assetId
      ),
    };
    return this.commit(next);
  }

  async createDistribution(
    input: CreateDistributionInput,
    actor: ActorContext
  ): Promise<OhunWorkspaceState> {
    const state = this.read();
    const asset = state.assets.find((a) => a.id === input.assetId && a.caseId === input.caseId);
    const recipient = state.members.find(
      (m) => m.id === input.recipientMemberId && m.caseId === input.caseId
    );
    if (!asset || !recipient) {
      throw new OhunRepositoryError('NOT_FOUND', 'Asset or recipient not found.');
    }

    const now = new Date().toISOString();
    const distributionId = generateId('dst');
    const confirmationId = generateId('cnf');

    const sharePercent =
      input.distributionType === 'percentage' && input.sharePercent !== undefined
        ? Math.max(0, Math.min(200, input.sharePercent))
        : undefined;
    const amount =
      input.distributionType === 'amount' && input.amount !== undefined
        ? Math.max(0, input.amount)
        : undefined;

    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, input.caseId, now),
      distributions: [
        {
          id: distributionId,
          caseId: input.caseId,
          assetId: input.assetId,
          recipientMemberId: input.recipientMemberId,
          distributionType: input.distributionType,
          sharePercent,
          amount,
          quantityLabel: input.quantityLabel?.trim() || undefined,
          status: input.status,
          note: input.note.trim(),
          handedOverAt: input.status === 'handed_over' ? now : undefined,
          createdAt: now,
          updatedAt: now,
        },
        ...state.distributions,
      ],
      confirmations: [
        {
          id: confirmationId,
          caseId: input.caseId,
          distributionId,
          memberId: input.recipientMemberId,
          status: 'pending',
          updatedAt: now,
        },
        ...state.confirmations,
      ],
      auditLogs: appendAudit(
        state,
        input.caseId,
        actor,
        'distribution.created',
        'distribution',
        `Assigned "${asset.title}" to ${recipient.fullName}`,
        distributionId,
        {
          type: input.distributionType,
          sharePercent: sharePercent ?? null,
        }
      ),
    };
    return this.commit(next);
  }

  async addProof(input: AddProofInput, actor: ActorContext): Promise<OhunWorkspaceState> {
    const title = input.title.trim();
    if (!title) {
      throw new OhunRepositoryError('VALIDATION_ERROR', 'Proof title is required.');
    }

    const state = this.read();
    const now = new Date().toISOString();
    const proofId = generateId('prf');

    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, input.caseId, now),
      proofs: [
        {
          id: proofId,
          caseId: input.caseId,
          distributionId: input.distributionId,
          assetId: input.assetId,
          title,
          proofType: input.proofType,
          fileName: input.fileName,
          mimeType: input.mimeType,
          fileSizeBytes: input.fileSizeBytes,
          previewDataUrl: input.previewDataUrl,
          note: input.note.trim(),
          uploadedByMemberId: actor.memberId,
          status: 'submitted',
          createdAt: now,
        },
        ...state.proofs,
      ],
      auditLogs: appendAudit(
        state,
        input.caseId,
        actor,
        'proof.submitted',
        'proof',
        `Uploaded proof "${title}" (${input.fileName})`,
        proofId,
        { proofType: input.proofType, fileSizeBytes: input.fileSizeBytes }
      ),
    };
    return this.commit(next);
  }

  async reviewProof(input: ReviewProofInput, actor: ActorContext): Promise<OhunWorkspaceState> {
    if (actor.role !== 'pro_owner' && actor.role !== 'family_owner') {
      throw new OhunRepositoryError(
        'UNAUTHORIZED_ROLE',
        'Only an organizer or professional can review a proof.'
      );
    }
    if ((input.status === 'rejected' || input.status === 'needs_info') && !input.comment?.trim()) {
      throw new OhunRepositoryError(
        'REASON_REQUIRED',
        'A written reason is required when rejecting or requesting more info.'
      );
    }

    const state = this.read();
    const proof = state.proofs.find((p) => p.id === input.proofId && p.caseId === input.caseId);
    if (!proof) {
      throw new OhunRepositoryError('NOT_FOUND', 'Proof not found.');
    }

    const now = new Date().toISOString();
    const action: AuditAction =
      input.status === 'verified'
        ? 'proof.verified'
        : input.status === 'needs_info'
        ? 'proof.needs_info'
        : 'proof.rejected';

    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, input.caseId, now),
      proofs: state.proofs.map((p) =>
        p.id === input.proofId
          ? {
              ...p,
              status: input.status,
              reviewComment: input.comment?.trim() || p.reviewComment,
              reviewedByMemberId: actor.memberId,
              reviewedAt: now,
            }
          : p
      ),
      auditLogs: appendAudit(
        state,
        input.caseId,
        actor,
        action,
        'proof',
        `Proof "${proof.title}" marked as ${input.status}${
          input.comment?.trim() ? ` — ${input.comment.trim()}` : ''
        }`,
        proof.id
      ),
    };
    return this.commit(next);
  }

  async submitConfirmation(
    input: SubmitConfirmationInput,
    actor: ActorContext
  ): Promise<OhunWorkspaceState> {
    const state = this.read();
    const distribution = state.distributions.find(
      (d) => d.id === input.distributionId && d.caseId === input.caseId
    );
    if (!distribution) {
      throw new OhunRepositoryError('NOT_FOUND', 'Distribution not found.');
    }

    // RM-02: Non-substitution — nobody can confirm/dispute on behalf of another member
    if (distribution.recipientMemberId !== actor.memberId) {
      throw new OhunRepositoryError(
        'RM02_PROXY_FORBIDDEN',
        'Non-substitution rule: only the recipient can confirm or dispute this distribution.'
      );
    }

    if (input.status === 'disputed_question' && !input.comment?.trim()) {
      throw new OhunRepositoryError(
        'REASON_REQUIRED',
        'A written reason is required to raise a question or dispute.'
      );
    }

    const now = new Date().toISOString();
    const asset = state.assets.find((a) => a.id === distribution.assetId);
    const existing = state.confirmations.find((c) => c.distributionId === input.distributionId);

    const updatedConfirmation = existing
      ? {
          ...existing,
          status: input.status,
          comment: input.comment?.trim() || undefined,
          confirmedAt: input.status === 'confirmed' ? now : undefined,
          updatedAt: now,
        }
      : {
          id: generateId('cnf'),
          caseId: input.caseId,
          distributionId: input.distributionId,
          memberId: actor.memberId,
          status: input.status,
          comment: input.comment?.trim() || undefined,
          confirmedAt: input.status === 'confirmed' ? now : undefined,
          updatedAt: now,
        };

    const nextConfirmations = existing
      ? state.confirmations.map((c) => (c.id === existing.id ? updatedConfirmation : c))
      : [updatedConfirmation, ...state.confirmations];

    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, input.caseId, now),
      confirmations: nextConfirmations,
      auditLogs: appendAudit(
        state,
        input.caseId,
        actor,
        input.status === 'confirmed' ? 'confirmation.confirmed' : 'confirmation.disputed',
        'confirmation',
        input.status === 'confirmed'
          ? `Confirmed receipt of "${asset?.title ?? 'lot'}"`
          : `Question/dispute raised on "${asset?.title ?? 'lot'}": ${input.comment?.trim()}`,
        updatedConfirmation.id
      ),
    };
    return this.commit(next);
  }

  async replyToDispute(
    input: ReplyToDisputeInput,
    actor: ActorContext
  ): Promise<OhunWorkspaceState> {
    const reply = input.reply.trim();
    if (!reply) {
      throw new OhunRepositoryError('REASON_REQUIRED', 'Reply text is required.');
    }

    const state = this.read();
    const confirmation = state.confirmations.find(
      (c) => c.id === input.confirmationId && c.caseId === input.caseId
    );
    if (!confirmation) {
      throw new OhunRepositoryError('NOT_FOUND', 'Confirmation not found.');
    }

    const now = new Date().toISOString();
    const next: OhunWorkspaceState = {
      ...state,
      cases: cloneAndTouchCase(state.cases, input.caseId, now),
      confirmations: state.confirmations.map((c) =>
        c.id === input.confirmationId
          ? {
              ...c,
              organizerReply: reply,
              repliedByMemberId: actor.memberId,
              repliedAt: now,
              updatedAt: now,
            }
          : c
      ),
      auditLogs: appendAudit(
        state,
        input.caseId,
        actor,
        'confirmation.replied',
        'confirmation',
        `Organizer replied to question: ${reply}`,
        confirmation.id
      ),
    };
    return this.commit(next);
  }

  async resetDemoData(locale: OhunLocale): Promise<OhunWorkspaceState> {
    this.lastLocale = locale;
    const seed = createMockSeed(locale);
    const now = new Date().toISOString();
    const resetSeed: OhunWorkspaceState = {
      ...seed,
      auditLogs: [
        {
          id: generateId('log'),
          caseId: 'global',
          actorMemberId: 'system',
          actorName: 'Ohun Demo',
          actorRole: 'family_owner',
          action: 'demo.reset',
          entityType: 'system',
          summary:
            locale === 'en'
              ? 'Demo workspace reset to default seed scenarios.'
              : 'Espace de démonstration réinitialisé aux scénarios d’origine.',
          createdAt: now,
        },
        ...seed.auditLogs,
      ],
    };
    return this.commit(resetSeed);
  }
}
