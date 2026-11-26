const DEFAULT_TARGET_URL = 'https://osisbpm.web.id';
const DEFAULT_REDIRECT_DURATION_MS = 5000;

function normalizeTargetUrl(rawUrl: string | undefined): string {
  if (!rawUrl) return DEFAULT_TARGET_URL;
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return DEFAULT_TARGET_URL;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return DEFAULT_TARGET_URL;
    }
    return trimmed;
  } catch {
    return DEFAULT_TARGET_URL;
  }
}

function normalizeDurationMs(rawDuration: string | undefined): number {
  if (!rawDuration) return DEFAULT_REDIRECT_DURATION_MS;
  const parsed = Number(rawDuration.trim());
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return DEFAULT_REDIRECT_DURATION_MS;
  }
  return Math.round(parsed);
}

export function getRedirectConfig(): {
  targetUrl: string;
  redirectDurationMs: number;
} {
  return {
    targetUrl: normalizeTargetUrl(
      process.env.TARGET_URL ?? process.env.NEXT_PUBLIC_TARGET_URL,
    ),
    redirectDurationMs: normalizeDurationMs(
      process.env.REDIRECT_DURATION_MS ?? process.env.NEXT_PUBLIC_REDIRECT_DURATION_MS,
    ),
  };
}

export const TARGET_URL = normalizeTargetUrl(process.env.NEXT_PUBLIC_TARGET_URL);
export const REDIRECT_DURATION_MS = normalizeDurationMs(
  process.env.NEXT_PUBLIC_REDIRECT_DURATION_MS,
);
