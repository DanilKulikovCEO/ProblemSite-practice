/**
 * @fileoverview API Route pour la gestion des messages de contact
 * Fournit les endpoints GET (liste) et POST (création) pour les messages.
 *
 * @module api/contact
 * @requires next/server
 * @requires fs/promises
 * @requires path
 */

import { NextResponse } from 'next/server';
import { getSessionFromCookie } from '@/lib/auth';
import { addContact } from '@/lib/event-db';

/**
 * POST /api/contact
 * Crée un nouveau message de contact
 *
 * @async
 * @function POST
 * @param {Request} request - Requête HTTP avec les données du message
 * @returns {Promise<NextResponse>} Message créé (201) ou erreur (400/500)
 *
 * @example
 * // Body de la requête
 * {
 *   "name": "Jean Dupont",
 *   "email": "jean@example.com",
 *   "subject": "Question sur un événement",
 *   "message": "Bonjour, j'aimerais savoir..."
 * }
 *
 * @example
 * // Réponse succès (201)
 * {
 *   "id": "contact-1702...",
 *   "name": "Jean Dupont",
 *   "email": "jean@example.com",
 *   "subject": "Question sur un événement",
 *   "message": "Bonjour, j'aimerais savoir...",
 *   "createdAt": "2024-12-12T10:30:00.000Z",
 *   "status": "new"
 * }
 */
export async function POST(request) {
    try {
        // Extraction des données du body
        const body = await request.json();
        if (body?.consent !== true) {
            return NextResponse.json({ message: 'Необходимо согласие на обработку персональных данных' }, { status: 400 });
        }
        const { name, email, subject, message } = body;

        // ==================== VALIDATION ====================
        const errors = [];

        if (!name || name.trim().length < 2) {
            errors.push("Требуется имя (минимум 2 символа)");
        }

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.push('Некорректный адрес электронной почты');
        }

        if (!subject || subject.trim().length < 5) {
            errors.push("Укажите тему (минимум 5 символов)");
        }

        if (!message || message.trim().length < 20) {
            errors.push("Требуется сообщение (минимум 20 символов)");
        }

        if (message && message.length > 2000) {
            errors.push("Сообщение не может превышать 2000 символов.");
        }

        // Si erreurs de validation, retourner 400
        if (errors.length > 0) {
            return NextResponse.json(
                { message: "Неверные данные", errors },
                { status: 400 }
            );
        }

        // ==================== CRÉATION DU MESSAGE ====================


        // Création du nouveau message avec métadonnées
        const newContact = {
            id: crypto.randomUUID(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            subject: subject.trim(),
            message: message.trim(),
            createdAt: new Date().toISOString(),
            status: 'new', // new, read, replied, archived
        };

        // Ajout au début de la liste (plus récent en premier)
        addContact(newContact);


        // TODO: send a mail


        // Retourne le message créé avec status 201
        return NextResponse.json(newContact, { status: 201 });

    } catch (error) {
        console.error("Ошибка создания контакта:", error);
        return NextResponse.json(
            { message: "Ошибка отправки сообщения" },
            { status: 500 }
        );
    }
}
