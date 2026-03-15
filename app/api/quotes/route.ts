import { NextRequest, NextResponse } from 'next/server';
import { addQuoteRequest, listQuoteRequests, updateQuoteStatus } from '@/lib/storage';
import { isAuthenticated } from '@/lib/auth';
import { v4 as uuid } from 'uuid';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, projectType, serviceNeeded, location, budgetRange, preferredTime, message } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
    }

    const quote = {
      id: uuid(),
      name,
      phone,
      email: email || '',
      projectType: projectType || '',
      serviceNeeded: serviceNeeded || '',
      location: location || '',
      budgetRange: budgetRange || '',
      preferredTime: preferredTime || '',
      message: message || '',
      status: 'new' as const,
      read: false,
      createdAt: new Date().toISOString(),
    };

    addQuoteRequest(quote);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function GET() {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const quotes = listQuoteRequests();
  return NextResponse.json(quotes);
}

export async function PATCH(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id, status } = await req.json();
  updateQuoteStatus(id, status);
  return NextResponse.json({ success: true });
}
