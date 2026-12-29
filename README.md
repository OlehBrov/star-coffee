# Star Coffee

Демонстраційний вебзастосунок кав'ярні. Документація: [docs/PRD.md](docs/PRD.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Запуск

Потрібні Node.js 22.12 або новіший і база PostgreSQL.

1. `npm install`
2. Скопіюйте `.env.example` у `.env` і впишіть рядки підключення. Для Neon рядки робочої бази можна натомість отримати командами `neon link` і `neon env pull` (запишуться в `.env.local`); `TEST_DATABASE_URL` вписуйте самі. Значення з `.env.local` мають перевагу над `.env`.
3. `npx prisma generate`
4. `npm run db:migrate` створює таблиці.
5. `npm run db:seed` додає демонстраційні дані. Повторний запуск не створює дублікатів і не змінює наявні записи.
6. `npm run dev`

## Перевірки

- `npm run typecheck`: типи.
- `npm test`: Playwright збирає застосунок і перевіряє його на 1512 px і 428 px. Перед першим запуском: `npx playwright install chromium`.

Тести **очищають** базу з `TEST_DATABASE_URL`. Її назва має закінчуватися на `_test`, а сама база не може збігатися з робочою, інакше тести не запустяться.
