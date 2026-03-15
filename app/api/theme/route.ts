import { NextRequest, NextResponse } from 'next/server';
import { getTheme, updateTheme } from '@/lib/storage';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  const theme = getTheme();
  return NextResponse.json(theme);
}

export async function PUT(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const updated = updateTheme(body);
  return NextResponse.json(updated);
}
