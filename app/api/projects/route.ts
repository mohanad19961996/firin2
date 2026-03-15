import { NextRequest, NextResponse } from 'next/server';
import { listProjects, upsertProject, deleteProject } from '@/lib/storage';
import { isAuthenticated } from '@/lib/auth';

export async function GET() {
  const data = listProjects();
  return NextResponse.json(data, {
    headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
  });
}

export async function POST(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const result = upsertProject(body);
  return NextResponse.json(result);
}

export async function DELETE(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await req.json();
  deleteProject(id);
  return NextResponse.json({ success: true });
}
