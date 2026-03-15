import { NextRequest, NextResponse } from 'next/server';
import { getHomepage, updateHomepage } from '@/lib/storage';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  const data = getHomepage();
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
  });
}

export async function PUT(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const updated = updateHomepage(body);
  return NextResponse.json(updated);
}
