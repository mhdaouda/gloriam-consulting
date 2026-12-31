export type OhunLocale = 'fr' | 'en';

export type ManagementMode = 'pro' | 'family';

/**
 * Interactive demo views use `pro_owner`, `family_owner`, `heir_participant`.
 * `observer` is reserved in the domain model for Phase 2 (Supabase RLS read-only witness).
 */
export type OhunRole = 'pro_owner' | 'family_owner' | 'heir_participant' | 'observer';

export type DemoRole = 'pro_owner' | 'family_owner' | 'heir_participant';

export type CaseStatus = 'active' | 'review' | 'closed';

export type AssetSide = 'asset' | 'liability';

export type AssetCategory =
  | 'real_estate'
  | 'financial'
  | 'vehicle'
  | 'valuables'
  | 'furniture'
  | 'keepsakes'
  | 'digital_asset'
  | 'debt_liability'
  | 'other';

export type DistributionType = 'in_kind' | 'percentage' | 'amount';

export type DistributionStatus = 'planned' | 'handed_over' | 'cancelled';

export type ProofType = 'photo' | 'pdf' | 'receipt' | 'attestation' | 'note';

export type ProofStatus = 'submitted' | 'verified' | 'needs_info' | 'rejected';

export type ConfirmationStatus = 'pending' | 'confirmed' | 'disputed_question';

export type AuditAction =
  | 'role.switched'
  | 'case.created'
  | 'member.invited'
  | 'asset.created'
  | 'asset.updated'
  | 'asset.deleted'
  | 'distribution.created'
  | 'distribution.updated'
  | 'proof.submitted'
  | 'proof.verified'
  | 'proof.needs_info'
  | 'proof.rejected'
  | 'confirmation.confirmed'
  | 'confirmation.disputed'
  | 'confirmation.replied'
  | 'demo.reset';

export interface BilingualText {
  fr: string;
  en: string;
}

export interface EstateCase {
  id: string;
  reference: string;
  title: string;
  deceasedFullName: string;
  dateOfPassing: string; // ISO date YYYY-MM-DD
  managementMode: ManagementMode;
  status: CaseStatus;
  currency: 'EUR' | 'USD' | 'CHF' | 'XOF';
  location: string;
  notes: string;
  createdByMemberId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CaseMember {
  id: string;
  caseId: string;
  fullName: string;
  email: string;
  role: OhunRole;
  relationship: string;
  title?: string;
  joinedAt: string;
}

export interface EstateAsset {
  id: string;
  caseId: string;
  title: string;
  category: AssetCategory;
  side: AssetSide;
  estimatedValue: number | null; // Optional — keepsakes & sentimental items can stay unpriced
  isSentimental: boolean;
  location: string;
  condition: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Distribution {
  id: string;
  caseId: string;
  assetId: string;
  recipientMemberId: string;
  distributionType: DistributionType;
  sharePercent?: number; // 0..100 when distributionType === 'percentage'
  amount?: number; // numeric amount when distributionType === 'amount'
  quantityLabel?: string; // e.g., "1 lot", "Original binder"
  status: DistributionStatus;
  note: string;
  handedOverAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProofDocument {
  id: string;
  caseId: string;
  distributionId?: string;
  assetId?: string;
  title: string;
  proofType: ProofType;
  fileName: string;
  mimeType: string;
  fileSizeBytes: number;
  previewDataUrl?: string; // Compressed thumbnail (< 150 KB) for images only
  note: string;
  uploadedByMemberId: string;
  status: ProofStatus;
  reviewComment?: string;
  reviewedByMemberId?: string;
  reviewedAt?: string;
  createdAt: string;
}

export interface Confirmation {
  id: string;
  caseId: string;
  distributionId: string;
  memberId: string;
  status: ConfirmationStatus;
  comment?: string;
  confirmedAt?: string;
  organizerReply?: string;
  repliedByMemberId?: string;
  repliedAt?: string;
  updatedAt: string;
}

export interface AuditLogEntry {
  id: string;
  caseId: string | 'global';
  actorMemberId: string;
  actorName: string;
  actorRole: DemoRole;
  action: AuditAction;
  entityType: 'case' | 'member' | 'asset' | 'distribution' | 'proof' | 'confirmation' | 'system';
  entityId?: string;
  summary: BilingualText | string;
  metadata?: Record<string, string | number | boolean | null>;
  createdAt: string;
}

export interface OhunWorkspaceState {
  schemaVersion: number;
  activeRole: DemoRole;
  activeCaseId: string;
  cases: EstateCase[];
  members: CaseMember[];
  assets: EstateAsset[];
  distributions: Distribution[];
  proofs: ProofDocument[];
  confirmations: Confirmation[];
  auditLogs: AuditLogEntry[];
}

export interface ActorContext {
  role: DemoRole;
  memberId: string;
  name: string;
}

export interface CreateCaseInput {
  title: string;
  deceasedFullName: string;
  dateOfPassing: string;
  managementMode: ManagementMode;
  currency: EstateCase['currency'];
  location: string;
  notes: string;
  organizerName: string;
  organizerRelationship: string;
}

export interface InviteMemberInput {
  caseId: string;
  fullName: string;
  email: string;
  role: OhunRole;
  relationship: string;
}

export interface CreateAssetInput {
  caseId: string;
  title: string;
  category: AssetCategory;
  side: AssetSide;
  estimatedValue: number | null;
  isSentimental: boolean;
  location: string;
  condition: string;
  description: string;
}

export interface UpdateAssetInput extends Partial<Omit<CreateAssetInput, 'caseId'>> {
  id: string;
  caseId: string;
}

export interface CreateDistributionInput {
  caseId: string;
  assetId: string;
  recipientMemberId: string;
  distributionType: DistributionType;
  sharePercent?: number;
  amount?: number;
  quantityLabel?: string;
  status: DistributionStatus;
  note: string;
}

export interface AddProofInput {
  caseId: string;
  distributionId?: string;
  assetId?: string;
  title: string;
  proofType: ProofType;
  fileName: string;
  mimeType: string;
  fileSizeBytes: number;
  previewDataUrl?: string;
  note: string;
}

export interface ReviewProofInput {
  proofId: string;
  caseId: string;
  status: Exclude<ProofStatus, 'submitted'>;
  comment?: string;
}

export interface SubmitConfirmationInput {
  distributionId: string;
  caseId: string;
  status: Exclude<ConfirmationStatus, 'pending'>;
  comment?: string;
}

export interface ReplyToDisputeInput {
  confirmationId: string;
  caseId: string;
  reply: string;
}
