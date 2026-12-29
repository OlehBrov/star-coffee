# Spec: перша сторінка (етап 1)

Status: ready-for-agent
Погодження користувачем: погоджено 2026-12-29.

Джерела: `docs/PRD.md` (етап 1), `docs/DESIGN.md`, `docs/ARCHITECTURE.md`, `GLOSSARY.md`.

## Problem Statement

Guest чує про кав'ярню Star Coffee, але не має де побачити, що вона пропонує: які є Product, скільки вони коштують, які відбуваються Event і як зв'язатися із закладом. Власникові демо ні на чому показати бренд і немає основи для наступних етапів: авторизації, кошика та покупки.

## Solution

Одна сторінка англійською мовою за макетом: шапка, hero, переваги, We make delicious, Products, Events, Contacts і footer. Вона працює на desktop і мобільному, оформлена в кавових кольорах під брендом Star Coffee. Product і Event надходять із бази. Дії, які з'являться на пізніших етапах, видимі, але чесно позначені як недоступні.

## User Stories

### Шапка й навігація

1. As a Guest, I want to see the Star Coffee text logo in the header, so that I know whose site I am on.
2. As a Guest, I want Home / Select / Shop links in the header, so that I can jump to the part of the page I need.
3. As a Guest on a phone, I want the navigation behind a burger button, so that it does not take up the small screen.
4. As a Guest on a phone, I want the menu to close after I choose a link, so that I immediately see the section I chose.
5. As a Guest using a keyboard, I want to open the menu, move through it and close it with Escape, so that I can navigate without a mouse.
6. As a Guest using a screen reader, I want the burger button to have a name and announce whether the menu is open, so that I understand its state.

### Hero

7. As a Guest, I want a clear headline and image on the first screen, so that I understand at once that this is a coffee shop.
8. As a Guest, I want "Select a coffee" to take me to Products, so that I can start choosing without scrolling.
9. As a Guest, I want "More" to scroll to the advantages, so that I can learn why to choose this shop.
10. As a Guest, I want to see the shop's figures, so that I get an impression of its scale.
11. As a Guest, I want to see the 45% discount badge as in the mockup, so that the page has its intended promotional look.
12. As a Guest, I want the listed prices to be the actual catalogue prices, so that the decorative badge does not change or confuse them.

### Переваги та We make delicious

13. As a Guest, I want to see the Tasty, Fast and Available advantages, so that I quickly grasp the shop's strengths.
14. As a Guest, I want a photo and text about how the coffee is made, so that I can trust its quality.
15. As a Guest, I want "Cooking Process" to be visibly unavailable for now, so that I do not think the site is broken.

### Products

16. As a Guest, I want to see each Product's image, name, description, price and volume, so that I can compare drinks.
17. As a Guest, I want to page through Products with previous and next buttons, so that I can see the whole catalogue.
18. As a Guest on a phone, I want to swipe the carousel, so that browsing feels natural.
19. As a Guest using a keyboard, I want to reach and operate the carousel controls with a visible focus, so that every Product is accessible to me.
20. As a Guest, I want the previous or next button to be disabled at the edge of the list, so that I know there is nothing further.
21. As a Guest, I want "Buy Product" to be visible but inactive with the caption "Coming soon", so that I know buying will come later.
22. As a Guest, I want a clear message when there are no Products, so that I do not see an unexplained gap.
23. As a Guest, I want the rest of the page to work when the catalogue fails to load, so that I can still find the contacts.
24. As the shop owner, I want a Product change in the database to appear after a page refresh, so that I do not need to change code or redeploy.

### Events

25. As a Guest, I want to see Event cards, so that I know what is going on at the shop.
26. As a Guest, I want an Event's "More" button to be visibly unavailable for now, so that I do not expect a details page.
27. As a Guest, I want a clear message when there are no Events, so that I understand the section is empty on purpose.
28. As the shop owner, I want Events to come from the database, so that I can update them without changing code.

### Contacts і footer

29. As a Guest, I want to see the shop's Instagram and phone, so that I can get in touch.
30. As a Guest on a phone, I want to tap the phone number to call, so that I do not have to copy it.
31. As a Guest, I want footer links to the sections, so that I can navigate from the bottom of the page.
32. As a Guest, I want a "back to top" button, so that I can return to the start quickly.

### Якість і бренд

33. As a Guest on a phone, I want no horizontal page scrolling, so that the page is comfortable to read.
34. As a Guest with low vision, I want sufficient text contrast, so that I can read all the content.
35. As a Guest sensitive to motion, I want smooth scrolling and animation reduced when my system asks for it, so that the page does not cause discomfort.
36. As a Guest using a screen reader, I want headings, landmarks and meaningful image descriptions, so that I can understand the page structure.
37. As a Guest on a slow connection, I want the main content to appear without waiting for the catalogue, so that a sleeping database does not leave me with a blank screen.
38. As the shop owner, I want no green and no Starbucks name, logo or imagery, so that the site has its own brand.
39. As a developer, I want a repeatable seed command, so that I can get a filled catalogue on a new database.

## Implementation Decisions

### Модулі

- **Кістяк застосунку**: Next.js, TypeScript, Tailwind CSS, Prisma. Версії фіксуються під час створення. Зразок змінних середовища є в репозиторії, справжні секрети ні.
- **Каталог**: єдиний серверний модуль із двома операціями: отримати всі Product та отримати всі Event, у порядку показу. Лише він звертається до бази; секції не знають про Prisma.
- **Секції сторінки**: окремий компонент на кожну секцію з PRD. Тексти статичних секцій живуть у коді, Product і Event тільки в базі.
- **Інтерактивні частини**: на клієнті працюють лише мобільне меню та карусель; решта рендериться на сервері.
- **Тема**: токени з `docs/DESIGN.md` оголошено один раз; hex у компонентах заборонено.

### Дані

| Product | Event |
|---|---|
| ідентифікатор | ідентифікатор |
| назва | назва |
| опис | опис |
| ціна, ціле число в найменших одиницях валюти, більше 0 | зображення та його текстовий опис |
| об'єм у мілілітрах, ціле число, більше 0 | порядок показу |
| зображення та його текстовий опис | |
| порядок показу | |

- Зображення лежать у проєкті, база зберігає шлях до них.
- Валюта одна на весь застосунок і не зберігається в Product. Форматування ціни зосереджене в одному місці.
- Повторний запуск seed не створює дублікатів.

### Поведінка

- Product і Event читаються під час запиту, а не під час збірки.
- Статичні секції не чекають на базу: Products і Events довантажуються окремо й мають стан завантаження.
- Products і Events незалежно мають стани «порожньо» та «помилка». Помилка однієї секції не ламає іншу чи сторінку; технічні деталі Guest не бачить.
- Недоступні кнопки («Buy Product», «More» в Events, «Cooking Process») нічого не виконують, залишаються доступними з клавіатури й повідомляють свою недоступність програмам зчитування.
- Карусель гортається кнопками, свайпом і з клавіатури, не прокручується автоматично й не зациклюється.
- Відкрите мобільне меню закривається після вибору посилання та за Escape; після Escape фокус повертається на «бургер».
- Значок 45% є лише оформленням: у даних знижки немає.

### Вигляд

- Контрольні ширини: 1512 px та 428 px (iPhone 13 Pro Max). Між ними й до 360 px сторінка лишається придатною до користування без горизонтального прокручування.
- Дрібний кольоровий текст на темному фоні використовує `coffee-300`; `coffee-500` лише для великого тексту, кнопок і рамок.
- Перед версткою виконавець звіряє у Figma шрифт, розміри, відступи й тексти. Якщо макет недоступний, це блокер, про який слід повідомити, а не привід вигадувати.

## Testing Decisions

- **Один шов, погоджений користувачем: браузер.** Playwright відкриває зібраний застосунок, підключений до бази `star_coffee`, спільної із сайтом (рішення користувача, 2026-12-29).
- Хороший тест перевіряє те, що бачить і робить Guest: шукає елементи за роллю та назвою, а не за CSS-класом чи внутрішнім станом. Окремих тестів для модуля каталогу й компонентів немає.
- Тести додають записи з id `test-…` і видаляють лише їх; дані сайту не змінюють.
- Попередніх тестів у репозиторії немає; ці стануть зразком для наступних етапів.

Що перевіряємо на обох контрольних ширинах, де це доречно:

1. Усі секції присутні, посилання навігації та footer ведуть до своїх секцій.
2. Product показує назву, опис, відформатовану ціну й об'єм із бази; Event показує свої дані.
3. Зміна в базі видна після оновлення сторінки.
4. Порожня база дає повідомлення в Products і Events.
5. За недоступної бази статичні секції працюють, а Products і Events показують помилку.
6. Каруселлю можна дійти до останнього Product лише з клавіатури; на краях відповідна кнопка неактивна.
7. Мобільне меню відкривається, закривається за Escape і після вибору посилання, фокус повертається правильно.
8. Недоступні кнопки оголошені недоступними й нічого не змінюють.
9. Немає горизонтального прокручування; текст сторінки не містить «Starbucks».
10. Автоматична перевірка доступності не знаходить серйозних порушень.

Відповідність макету, відсутність зеленого й символіки Starbucks на зображеннях перевіряє людина за знімками сторінки на 1512 px і 428 px.

## Out of Scope

- Реєстрація, вхід, Cart, Order та оплата (етапи 2–4).
- Окремі сторінки Product, Event і Cooking Process.
- Справжня знижка, пошук і фільтри.
- Адмінпанель: каталог заповнює seed.
- Інші мови інтерфейсу та світла тема.
- Вибір хостингу застосунку й публікація.

## Further Notes

Макет у Figma під час написання spec не переглядали: опис спирається на `docs/PRD.md` і `docs/DESIGN.md`.

Рішення користувача (2026-12-29):

- валюта цін та, що в макеті; виконавець визначає її під час звірки з Figma;
- Select і Shop ведуть до Products, доки немає окремої сторінки магазину; Home веде до початку сторінки;
- «More» в Events і «Cooking Process» неактивні, з підписом «Coming soon», як «Buy Product»;
- Instagram і телефон є явно вигаданими демонстраційними значеннями;
- зображення: нейтральні фото з ліцензією на вільне використання.

Макет звірено 2026-12-29 (задача 02): розміри, тексти, приклади й погоджені відмінності записано в `docs/DESIGN.md`.
