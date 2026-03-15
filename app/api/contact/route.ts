import { NextRequest, NextResponse } from 'next/server';
import { addContactMessage, listContactMessages, markMessageRead } from '@/lib/storage';
import { isAuthenticated } from '@/lib/auth';
import { v4 as uuid } from 'uuid';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, subject, message, serviceType } = body;

    if (!name || !phone || !message) {
      return NextResponse.json({ error: 'Name, phone, and message are required' }, { status: 400 });
    }

    const msg = {
      id: uuid(),
      name,
      phone,
      email: email || '',
      subject: subject || '',
      message,
      serviceType: serviceType || '',
      read: false,
      createdAt: new Date().toISOString(),
    };

    addContactMessage(msg);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function GET() {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const messages = listContactMessages();
  return NextResponse.json(messages);
}

export async function PATCH(req: NextRequest) {
  const auth = await isAuthenticated();
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await req.json();
  markMessageRead(id);
  return NextResponse.json({ success: true });
}
