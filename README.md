# EventHub

Учебный сайт мероприятий: просмотр, создание событий и запись на них.

## Запуск

Требуется Node.js 22.13 или новее.

```bash
npm install
cp .env.example .env.local
```

Замените `JWT_SECRET` в `.env.local` случайной строкой и запустите:

```bash
npm run dev
```

Откройте http://localhost:3000. Тестовый аккаунт: `test-local@example.com`, пароль `testpass123`. Локальная база SQLite создаётся автоматически в `local-data/`.
