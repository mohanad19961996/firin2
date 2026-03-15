import { NextRequest, NextResponse } from 'next/server';
import { listTestimonials, upsertTestimonial, deleteTestimonial } from '@/lib/storage';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  const data = listTestimonials();
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
  });
}

export async function POST(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const result = upsertTestimonial(body);
  return NextResponse.json(result);
}

export async function DELETE(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await req.json();
  deleteTestimonial(id);
  return NextResponse.json({ success: true });
}
