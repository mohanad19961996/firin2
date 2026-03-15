import { NextRequest, NextResponse } from 'next/server';
import { getNavbarConfig, updateNavbarConfig } from '@/lib/storage';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  const config = getNavbarConfig();
  if (!config) return NextResponse.json({ error: 'Not configured' }, { status: 404 });
  return NextResponse.json(config);
}

export async function PUT(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const updated = updateNavbarConfig(body);
  return NextResponse.json(updated);
}
