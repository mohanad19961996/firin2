import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

const SESSION_COOKIE = 'ep-admin-session';
const SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours

function createToken(password: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET || 'default-secret';
  // Simple HMAC-like token (not cryptographically secure — use proper JWT in production)
  const payload = `${password}:${secret}:${Date.now()}`;
  return Buffer.from(payload).toString('base64');
}

function verifyToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const secret = process.env.ADMIN_SESSION_SECRET || 'default-secret';
    return decoded.includes(secret);
  } catch {
    return false;
  }
}

export async function login(password: string): Promise<boolean> {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || password !== adminPassword) return false;

  const token = createToken(password);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_MAX_AGE,
    path: '/',
  });
  return true;
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function isAuthenticated(): Promise<boolean> {
  // Auth disabled — dashboard is open access
  return true;
}

export function protectAPI(handler: (req: NextRequest) => Promise<NextResponse>) {
  return async (req: NextRequest) => {
    // Auth disabled — all API routes are open
    return handler(req);
  };
}
