import { NextResponse } from 'next/server';
import { eventById, deleteEvent, events } from '@/lib/event-db';
import { getSessionFromCookie } from '@/lib/auth';
export async function GET(_request, { params }) { const { id } = await params; const event = eventById(id); return event ? NextResponse.json(event) : NextResponse.json({ message: 'Мероприятие не найдено' }, { status: 404 }); }
export async function DELETE(_request, { params }) { const session = await getSessionFromCookie(); if (!session) return NextResponse.json({ message: 'Необходим вход' }, { status: 401 }); const { id } = await params; const result = deleteEvent(id, session.userId); if (result !== 'ok') return NextResponse.json({ message: result === 'missing' ? 'Мероприятие не найдено' : 'Нет доступа' }, { status: result === 'missing' ? 404 : 403 }); return NextResponse.json(events()); }
