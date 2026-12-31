export const MAX_PROOF_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_THUMBNAIL_DATA_URL_BYTES = 150 * 1024; // ~150 KB cap for localStorage safety
const MAX_THUMBNAIL_DIMENSION = 480;

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'application/pdf',
  'text/plain',
]);

export type PreparedProofFile =
  | {
      ok: true;
      fileName: string;
      mimeType: string;
      fileSizeBytes: number;
      previewDataUrl?: string;
      compressed: boolean;
    }
  | {
      ok: false;
      errorCode: 'FILE_TOO_LARGE' | 'FILE_TYPE_UNSUPPORTED';
    };

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Invalid reader result'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('FileReader error'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load error'));
    img.src = src;
  });
}

async function createCompressedThumbnail(file: File): Promise<string | undefined> {
  try {
    const rawDataUrl = await readFileAsDataUrl(file);
    const img = await loadImage(rawDataUrl);

    const scale = Math.min(
      1,
      MAX_THUMBNAIL_DIMENSION / Math.max(img.width || 1, img.height || 1)
    );
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    let quality = 0.72;
    let compressed = canvas.toDataURL('image/jpeg', quality);
    while (compressed.length > MAX_THUMBNAIL_DATA_URL_BYTES && quality > 0.35) {
      quality -= 0.12;
      compressed = canvas.toDataURL('image/jpeg', quality);
    }

    if (compressed.length > MAX_THUMBNAIL_DATA_URL_BYTES) {
      return undefined;
    }
    return compressed;
  } catch {
    return undefined;
  }
}

/**
 * Validates file MIME and <= 10 MB limit.
 * For images, builds a compressed JPEG thumbnail (< 150 KB) so localStorage stays safe.
 */
export async function prepareProofFile(file: File): Promise<PreparedProofFile> {
  if (file.size > MAX_PROOF_FILE_BYTES) {
    return { ok: false, errorCode: 'FILE_TOO_LARGE' };
  }

  const normalizedMime = file.type || '';
  const hasAllowedExtension = /\.(pdf|jpe?g|png|webp|txt)$/i.test(file.name);
  if (!ALLOWED_MIME_TYPES.has(normalizedMime) && !hasAllowedExtension) {
    return { ok: false, errorCode: 'FILE_TYPE_UNSUPPORTED' };
  }

  const isImage =
    normalizedMime.startsWith('image/') || /\.(jpe?g|png|webp)$/i.test(file.name);

  let previewDataUrl: string | undefined;
  let compressed = false;

  if (isImage && typeof document !== 'undefined') {
    previewDataUrl = await createCompressedThumbnail(file);
    compressed = Boolean(previewDataUrl);
  }

  return {
    ok: true,
    fileName: file.name,
    mimeType: normalizedMime || (isImage ? 'image/jpeg' : 'application/pdf'),
    fileSizeBytes: file.size,
    previewDataUrl,
    compressed,
  };
}
