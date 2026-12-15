import { NextResponse } from 'next/server';
import { registrations, cancelRegistration } from '@/lib/event-db';
import { getSessionFromCookie } from '@/lib/auth';
export async function GET(_request, { params }) { const { id } = await params; const item = registrations().find(entry => entry.id === id); return item ? NextResponse.json(item) : NextResponse.json({ message: 'Запись не найдена' }, { status: 404 }); }
export async function DELETE(_request, { params }) { const session = await getSessionFromCookie(); if (!session) return NextResponse.json({ message: 'Необходим вход' }, { status: 401 }); const { id } = await params; const result = cancelRegistration(id, session.userId); if (result !== 'ok') return NextResponse.json({ message: result === 'missing' ? 'Запись не найдена' : 'Нет доступа' }, { status: result === 'missing' ? 404 : 403 }); return NextResponse.json({ success: true }); }
