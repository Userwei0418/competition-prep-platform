import { env } from 'cloudflare:workers';

const COOKIE_NAME = 'jift_admin_session';
const MAX_AGE_SECONDS = 14 * 24 * 60 * 60;

export function configuredAdminPasscode(): string {
  const fromWorker = typeof env?.ADMIN_PASSCODE === 'string' ? env.ADMIN_PASSCODE.trim() : '';
  if (fromWorker) return fromWorker;
  const fromNode = typeof process !== 'undefined' && typeof process.env?.ADMIN_PASSCODE === 'string'
    ? process.env.ADMIN_PASSCODE.trim()
    : '';
  return fromNode;
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqualString(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  if (aBytes.length !== bBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < aBytes.length; i += 1) {
    diff |= aBytes[i] ^ bBytes[i];
  }
  return diff === 0;
}

async function signPayload(payload: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(`jift-admin-v1:${secret}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return toHex(new Uint8Array(sig));
}

export async function verifyPasscode(candidate: string): Promise<boolean> {
  const secret = configuredAdminPasscode();
  if (!secret || !candidate) return false;
  const expectedHash = await signPayload('passcode-check', secret);
  const candidateHash = await signPayload('passcode-check', candidate.trim());
  return timingSafeEqualString(expectedHash, candidateHash);
}

export async function createAdminCookie(requestUrl: string): Promise<string> {
  const secret = configuredAdminPasscode();
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
  const payload = `admin.${exp}`;
  const signature = await signPayload(payload, secret);
  const secure = requestUrl.startsWith('https://') ? '; Secure' : '';
  return `${COOKIE_NAME}=${payload}.${signature}; Path=/; Max-Age=${MAX_AGE_SECONDS}; HttpOnly; SameSite=Lax${secure}`;
}

export function clearAdminCookie(requestUrl: string): string {
  const secure = requestUrl.startsWith('https://') ? '; Secure' : '';
  return `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure}`;
}

function readCookie(cookieHeader: string | null, name: string): string {
  if (!cookieHeader) return '';
  for (const part of cookieHeader.split(';')) {
    const [rawKey, ...rest] = part.trim().split('=');
    if (rawKey === name) return rest.join('=');
  }
  return '';
}

export async function isAdminRequest(request: Request): Promise<boolean> {
  const secret = configuredAdminPasscode();
  if (!secret) return false;
  const token = readCookie(request.headers.get('cookie'), COOKIE_NAME);
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'admin') return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const payload = `${parts[0]}.${parts[1]}`;
  const expectedSig = await signPayload(payload, secret);
  return timingSafeEqualString(expectedSig, parts[2]);
}

export function isSameOriginJson(request: Request): boolean {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false;
  return Boolean(request.headers.get('content-type')?.startsWith('application/json'));
}
