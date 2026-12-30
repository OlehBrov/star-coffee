# Star Coffee

Демонстраційний вебзастосунок кав'ярні. Етап 1 (перша сторінка) реалізовано; код наступних етапів не пишемо, доки користувач не погодить їхній spec.

## Документи

- `docs/PRD.md`: що будуємо, етапи, відкриті питання
- `docs/DESIGN.md`: макет, кольори, бренд
- `docs/ARCHITECTURE.md`: стек, база, правила
- `GLOSSARY.md`: терміни предметної області

## Порядок роботи

PRD → spec етапу → задачі → реалізація. Кожен етап проходить цей шлях окремо, починаючи з першої сторінки.

## Обов'язкові правила

- Зеленого кольору в проєкті немає: замість нього кавовий `#B25535` і його відтінки з `docs/DESIGN.md`.
- Назву, логотип і зображення Starbucks не використовуємо. Бренд: Star Coffee.
- Відкриті питання з PRD вирішує користувач, а не агент.
- Користувачеві відповідаємо українською.

## Agent skills

### Issue tracker

Issues and specs live as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary, recorded as a `Status:` line in each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
