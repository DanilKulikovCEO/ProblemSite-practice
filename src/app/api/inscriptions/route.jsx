import { NextResponse } from 'next/server';
import { registrations, register } from '@/lib/event-db';
import { getSessionFromCookie } from '@/lib/auth';
export async function GET() { return NextResponse.json(registrations()); }
export async function POST(request) { const session = await getSessionFromCookie(); if (!session) return NextResponse.json({ message: 'Необходим вход' }, { status: 401 }); let body; try { body = await request.json(); } catch { return NextResponse.json({ message: 'Некорректный запрос' }, { status: 400 }); } if (!body.event) return NextResponse.json({ message: 'Укажите мероприятие' }, { status: 400 }); const result = register(session.userId, body.event); return result.error ? NextResponse.json({ message: result.error }, { status: result.status }) : NextResponse.json(result.entry, { status: 201 }); }
