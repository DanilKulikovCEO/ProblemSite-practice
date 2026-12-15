import { NextResponse } from 'next/server';
import { categories } from '@/lib/event-db';
export async function GET(_request, { params }) { const { id } = await params; const category = categories().find(item => String(item.id) === String(id)); return category ? NextResponse.json(category) : NextResponse.json({ message: 'Категория не найдена' }, { status: 404 }); }
