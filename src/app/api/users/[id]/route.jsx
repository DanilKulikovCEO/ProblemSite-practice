import { NextResponse } from 'next/server';
import { deleteUser, userById } from '@/lib/user-db';
import { getSessionFromCookie } from '@/lib/auth';

export async function GET(request, { params }) {
    const { id } = await params;
    const session = await getSessionFromCookie();
    if (!session) return NextResponse.json({ message: 'Необходим вход' }, { status: 401 });
    const user = userById(id);
    if (!user) return NextResponse.json({ message: 'Пользователь не найден' }, { status: 404 });
    const { password, ...safeUser } = user;
    if (String(session.userId) !== String(id)) delete safeUser.email;
    return NextResponse.json(safeUser);
}

export async function DELETE(request, { params }) {
    const { id } = await params;
    const session = await getSessionFromCookie();
    if (!session) return NextResponse.json({ message: 'Необходим вход' }, { status: 401 });
    if (String(session.userId) !== String(id)) return NextResponse.json({ message: 'Нет доступа' }, { status: 403 });
    deleteUser(id);
    return NextResponse.json({ message: 'Аккаунт удалён' });
}
