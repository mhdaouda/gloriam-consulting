import type {
  AuditLogEntry,
  BilingualText,
  CaseMember,
  DemoRole,
  EstateCase,
  OhunLocale,
} from '../types/ohun';

export function resolveAuditSummary(
  summary: string | BilingualText,
  locale: OhunLocale
): string {
  if (typeof summary === 'string') return summary;
  return summary[locale] ?? summary.fr ?? summary.en;
}

export function formatCurrency(
  amount: number | null | undefined,
  currency: EstateCase['currency'],
  locale: OhunLocale
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return '—';
  }
  const intlLocale = locale === 'en' ? 'en-GB' : 'fr-FR';
  return new Intl.NumberFormat(intlLocale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string, locale: OhunLocale): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(iso: string, locale: OhunLocale): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function resolveActiveActorMember(
  members: CaseMember[],
  caseId: string,
  role: DemoRole
): CaseMember {
  const caseMembers = members.filter((m) => m.caseId === caseId);
  const exact = caseMembers.find((m) => m.role === role);
  if (exact) return exact;

  // Fallback for newly created family dossiers where a Pro or Heir role might not yet exist
  if (role === 'pro_owner') {
    return (
      members.find((m) => m.role === 'pro_owner') ?? {
        id: 'demo-pro-guest',
        caseId,
        fullName: 'Me Sophie Laurent',
        email: 's.laurent@etude-demo.example',
        role: 'pro_owner',
        relationship: 'Notaire',
        title: 'Notaire conseil (démo)',
        joinedAt: new Date().toISOString(),
      }
    );
  }
  if (role === 'family_owner') {
    return (
      caseMembers.find((m) => m.role === 'family_owner') ?? {
        id: 'demo-family-guest',
        caseId,
        fullName: 'Claire Martin',
        email: 'claire.martin@demo.example',
        role: 'family_owner',
        relationship: 'Fille · Organisatrice',
        joinedAt: new Date().toISOString(),
      }
    );
  }
  return (
    caseMembers.find((m) => m.role === 'heir_participant') ?? {
      id: 'demo-heir-guest',
      caseId,
      fullName: 'Lucas Martin',
      email: 'lucas.martin@demo.example',
      role: 'heir_participant',
      relationship: 'Fils · Héritier',
      joinedAt: new Date().toISOString(),
    }
  );
}

export function downloadBlob(content: string, fileName: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportAuditAsJson(
  logs: AuditLogEntry[],
  caseRef: string,
  locale: OhunLocale = 'fr'
) {
  const payload = {
    exportedAt: new Date().toISOString(),
    product: 'Ohun (Demo Mode)',
    locale,
    caseReference: caseRef,
    entryCount: logs.length,
    entries: logs.map((entry) => ({
      ...entry,
      summaryText: resolveAuditSummary(entry.summary, locale),
    })),
  };
  downloadBlob(
    JSON.stringify(payload, null, 2),
    `ohun-audit-${caseRef.toLowerCase()}.json`,
    'application/json;charset=utf-8'
  );
}

function escapeCsvCell(value: string | number | null | undefined): string {
  const raw = value === null || value === undefined ? '' : String(value);
  return `"${raw.replace(/"/g, '""')}"`;
}

export function exportAuditAsCsv(
  logs: AuditLogEntry[],
  caseRef: string,
  locale: OhunLocale = 'fr'
) {
  const headers = ['Timestamp', 'Case ID', 'Actor', 'Role', 'Action', 'Entity Type', 'Summary'];
  const rows = logs.map((entry) =>
    [
      entry.createdAt,
      entry.caseId,
      entry.actorName,
      entry.actorRole,
      entry.action,
      entry.entityType,
      resolveAuditSummary(entry.summary, locale),
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  downloadBlob(csv, `ohun-audit-${caseRef.toLowerCase()}.csv`, 'text/csv;charset=utf-8');
}

export function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
