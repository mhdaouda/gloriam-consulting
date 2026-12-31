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

/**
 * Storage-agnostic repository contract for Ohun.
 * Phase 1 uses `localRepository` (localStorage).
 * Phase 2 swaps in `supabaseRepository` (PostgreSQL + RLS + private Storage)
 * without rewriting UI components.
 */
export interface OhunRepository {
  loadState(locale: OhunLocale): Promise<OhunWorkspaceState>;
  setActiveRole(role: DemoRole, actor: ActorContext): Promise<OhunWorkspaceState>;
  setActiveCase(caseId: string): Promise<OhunWorkspaceState>;
  createCase(input: CreateCaseInput, actor: ActorContext): Promise<{ state: OhunWorkspaceState; caseId: string }>;
  inviteMember(input: InviteMemberInput, actor: ActorContext): Promise<OhunWorkspaceState>;
  createAsset(input: CreateAssetInput, actor: ActorContext): Promise<OhunWorkspaceState>;
  updateAsset(input: UpdateAssetInput, actor: ActorContext): Promise<OhunWorkspaceState>;
  deleteAsset(
    caseId: string,
    assetId: string,
    actor: ActorContext
  ): Promise<OhunWorkspaceState>;
  createDistribution(
    input: CreateDistributionInput,
    actor: ActorContext
  ): Promise<OhunWorkspaceState>;
  addProof(input: AddProofInput, actor: ActorContext): Promise<OhunWorkspaceState>;
  reviewProof(input: ReviewProofInput, actor: ActorContext): Promise<OhunWorkspaceState>;
  submitConfirmation(
    input: SubmitConfirmationInput,
    actor: ActorContext
  ): Promise<OhunWorkspaceState>;
  replyToDispute(
    input: ReplyToDisputeInput,
    actor: ActorContext
  ): Promise<OhunWorkspaceState>;
  resetDemoData(locale: OhunLocale): Promise<OhunWorkspaceState>;
}

export class OhunRepositoryError extends Error {
  constructor(
    public readonly code:
      | 'STORAGE_QUOTA'
      | 'NOT_FOUND'
      | 'RM02_PROXY_FORBIDDEN'
      | 'RM09_CONFIRMED_DISTRIBUTION'
      | 'UNAUTHORIZED_ROLE'
      | 'REASON_REQUIRED'
      | 'VALIDATION_ERROR',
    message: string
  ) {
    super(message);
    this.name = 'OhunRepositoryError';
  }
}
