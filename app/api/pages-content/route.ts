import { NextRequest, NextResponse } from 'next/server';
import { getPagesContent, updatePagesContent } from '@/lib/storage';

export async function GET() {
  return NextResponse.json(getPagesContent());
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const updated = updatePagesContent(body);
  return NextResponse.json(updated);
}
