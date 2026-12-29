# Star Coffee

Демонстраційний вебзастосунок кав'ярні. Документація: [docs/PRD.md](docs/PRD.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Запуск

Потрібні Node.js 22.12 або новіший і база PostgreSQL.

1. `npm install`
2. Скопіюйте `.env.example` у `.env` і впишіть рядки підключення. Для Neon рядки можна натомість отримати командами `neon link` і `neon env pull` (запишуться в `.env.local`). Значення з `.env.local` мають перевагу над `.env`.
3. `npx prisma generate`
4. `npm run db:migrate` створює таблиці.
5. `npm run db:seed` додає демонстраційні дані. Повторний запуск не створює дублікатів і не змінює наявні записи.
6. `npm run dev`

## Перевірки

- `npm run typecheck`: типи.
- `npm test`: Playwright збирає застосунок і перевіряє його на 1512 px і 428 px. Перед першим запуском: `npx playwright install chromium`.

Тести працюють із тією самою базою, що й сайт: додають записи з id `test-…` і видаляють лише їх. Під час запуску ці записи ненадовго видно на сайті.
