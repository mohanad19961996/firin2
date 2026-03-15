import { NextRequest, NextResponse } from 'next/server';
import { getPages, updatePages } from '@/lib/storage';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  return NextResponse.json(getPages());
}

export async function PUT(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const updated = updatePages(body);
  return NextResponse.json(updated);
}
