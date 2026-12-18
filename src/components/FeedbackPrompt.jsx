'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export default function FeedbackPrompt() {
    const [open, setOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (sessionStorage.getItem('feedback-dismissed')) return;
        const timer = setTimeout(() => setOpen(true), 5000);
        return () => clearTimeout(timer);
    }, []);

    function close() {
        sessionStorage.setItem('feedback-dismissed', '1');
        setOpen(false);
    }

    async function submit(event) {
        event.preventDefault();
        setSaving(true);
        setError('');
        const values = new FormData(event.currentTarget);
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    consent: values.has('consent'),
                    name: values.get('name'),
                    email: values.get('email'),
                    message: values.get('message'),
                    subject: 'Отзыв о сайте',
                }),
            });
            if (!response.ok) throw new Error('Не удалось сохранить отзыв. Проверьте поля и попробуйте ещё раз.');
            close();
        } catch (error) {
            setError(error.message || 'Не удалось сохранить отзыв.');
        } finally {
            setSaving(false);
        }
    }

    if (!open) return null;

    return (
        <aside aria-label="Отзыв о сайте" className="fixed max-h-[calc(100dvh-2rem)] overflow-y-auto bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-gray-200 bg-white p-5 text-gray-900 shadow-2xl">
            <button type="button" onClick={close} aria-label="Закрыть форму отзыва" className="absolute right-4 top-4 rounded p-1 text-gray-500 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-indigo-600"><X size={20} /></button>
            <h2 className="pr-8 text-lg font-bold">Как вам наш сайт?</h2>
            <p className="mt-1 text-sm text-gray-600">Поделитесь впечатлениями — это займёт всего минуту.</p>
            <form onSubmit={submit} className="mt-4 space-y-3">
                <label className="block text-sm font-medium">Имя
                    <input name="name" required minLength={2} maxLength={50} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 font-normal" />
                </label>
                <label className="block text-sm font-medium">Электронная почта
                    <input name="email" type="email" required maxLength={255} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 font-normal" />
                </label>
                <label className="block text-sm font-medium">Ваш отзыв
                    <textarea name="message" required minLength={20} maxLength={2000} rows={3} className="mt-1 w-full resize-y rounded-md border border-gray-300 px-3 py-2 font-normal" />
                </label>
                <label className="block text-sm">
                    <input type="checkbox" name="consent" required /> Согласен на обработку персональных данных: сохранение имени, почты и сообщения в локальной базе для обратной связи. Используйте вымышленные данные.
                </label>
                {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                <button disabled={saving} className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">{saving ? 'Сохранение…' : 'Отправить отзыв'}</button>
                <button type="button" onClick={close} className="w-full py-1 text-sm text-gray-500 hover:text-gray-800">Не сейчас</button>
            </form>
        </aside>
    );
}
