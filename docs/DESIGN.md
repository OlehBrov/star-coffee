# Дизайн

## Джерело

[Макет у Figma](https://www.figma.com/design/Uxd9iXIhxAFTdSkJPZEBeh/StarBucks----Copy-?node-id=15-21): `Frame 2` (desktop, 1512 px) та `iPhone 13 Pro Max - 1` (мобільна).

Розташування, пропорції та настрій беремо з макета. Відрізняються дві речі: колір і бренд.

## Колір

**Зеленого в проєкті немає.** Кожен зелений елемент макета стає кавовим: градієнти, заголовки, кнопки, рамки, іконки, світіння, підкладки фото, стакани на зображеннях.

Базовий колір заданий: `#B25535`. Решта відтінків є пропозицією.

| Токен | Hex | Контраст із білим | Контраст із фоном `#121517` | Призначення |
|---|---|---|---|---|
| `coffee-200` | `#F0C4AE` | 1.59 | 11.54 | світлі акценти |
| `coffee-300` | `#E39A78` | 2.29 | 8.00 | дрібний кольоровий текст, іконки |
| `coffee-400` | `#D0704C` | 3.44 | 5.33 | початок градієнта заголовків, hover рамок |
| `coffee-500` | `#B25535` | 4.95 | 3.71 | **базовий**: кнопки, рамки, великі заголовки |
| `coffee-600` | `#8F4229` | 7.05 | 2.60 | hover кнопок, підкладки фото |
| `coffee-700` | `#6B2F1C` | 10.25 | 1.79 | кінець градієнта кнопок |
| `coffee-900` | `#3D1B10` | 15.41 | 1.19 | світіння на фоні |

Градієнти:

- кнопки: `coffee-500` → `coffee-700`, текст білий;
- кольорові заголовки: `coffee-400` → `coffee-500`.

Орієнтир контрасту: щонайменше 4.5 для звичайного тексту і 3 для великого. Тому `coffee-500` на темному фоні придатний лише для великого тексту, а для дрібного беремо `coffee-300`.

Нейтральні кольори з макета і їхні токени:

| Токен | Hex | Призначення |
|---|---|---|
| `ink-900` | `#121517` | фон, текст на світлій картці |
| `ink-950` | `#0B0C0D` | фон footer |
| `white` | `#FFFFFF` | основний текст |
| `gray-200` | `#D9D9D9` | описи, рамки (у макеті рамки `#DADADA`, різниці не видно) |
| `gray-400` | `#BBB3B3` | текст footer |
| `gray-100` | `#E5E5E5` | середина градієнта картки переваг |
| `gray-50` | `#FBFBFB` | кінець градієнта картки переваг |

## Бренд

Назва: **Star Coffee**, логотип текстовий. Назву, логотип і фото з символікою Starbucks не використовуємо, замість них нейтральні зображення.

## Типографіка й форма

- шрифт Montserrat, розміри нижче у «Звірка з макетом»;
- заголовки секцій у два рядки: перший білий, другий кольоровий;
- кнопки у формі «пігулки», картки з тонкою рамкою та заокругленням;
- декор: хвилясті лінії, м'яке світіння, зубчасті значки.

## Звірка з макетом

Значення зчитано з Figma 2026-12-29. Координати `x, y` рахуються від лівого верхнього кута фрейма, розміри в px. Зелений градієнт макета тут уже замінено кавовими токенами. Там, де виміри розходяться з розділом «Відмінності від макета», діє цей розділ.

### Загальне

| | 1512 px | 428 px |
|---|---|---|
| Висота сторінки | 5006 | 4713 |
| Ліве поле вмісту | 130 | 24–28 |
| Права межа вмісту | 1382 | 380–403 |
| Фон | `#121517` | `#121517` |
| Фон footer | `#0B0C0D` | `#0B0C0D` |

- Шрифт: **Montserrat** (Regular, Medium, SemiBold, ExtraBold), ліцензія SIL OFL.
- Валюта: **долар США**. У макеті ціна записана як `7,45$`, об'єм як `330 ml`.
- Letter-spacing: -3 % у заголовках, показниках і логотипі, -2 % в описах і кнопках, 0 у навігації.

### Типографіка

Формат: розмір / line-height.

| Текст | Накреслення | 1512 px | 428 px | Колір |
|---|---|---|---|---|
| Логотип у шапці | ExtraBold | 37.6 / 109.5 % | 22 / 109.5 % | градієнт заголовків |
| Навігація | Regular | 19.2 / auto | у «бургері», розміру немає | `#D9D9D9` |
| Заголовок hero, We make, Contacts | ExtraBold | 80 / 109.5 % | 48 / 109.5 % | білий + градієнт заголовків |
| Заголовок Products, Events | ExtraBold | 80 / 109.5 % | 53.1 / 109.5 % | білий + градієнт заголовків |
| Опис hero | Regular | 20 / 163.5 % | 12 / 163.5 % | `#D9D9D9` |
| Опис We make, Events, Contacts | Regular | 20 / 163.5 % | 14 / 163.5 % | `#D9D9D9` |
| Опис Products | Regular | 20 / 163.5 % | 13.3 / 163.5 % | `#D9D9D9` |
| Показник | Regular | 62 / 109.5 % | 41.5 / 109.5 % | білий, «+» градієнтом |
| Підпис показника | Regular | 20 / 144.5 % | 12 / 144.5 % | `#D9D9D9` |
| «Select a coffee» | SemiBold | 24 / 146.5 % | 16 / 146.5 % | білий |
| «More» у hero | Regular | 24 / 146.5 % | 16 / 146.5 % | `#D9D9D9` |
| «Cooking Process» | SemiBold | 24 / 146.5 % | 14.2 / 146.5 % | білий |
| Назва переваги | Medium | 32 / 163.5 % | 18.6 / 163.5 % | `#121517` |
| Опис переваги | Regular | 20 / 163.5 % | 11.7 / 163.5 % | `#121517`, 90 % |
| Назва й ціна Product | Medium | 32 / 163.5 % | 21.2 / 163.5 % | білий |
| Опис та об'єм Product | Regular | 20 / 163.5 % | 13.3 / 163.5 % | `#D9D9D9` |
| «Buy Product» | SemiBold | 17.3 / 146.5 % | 11.4 / 146.5 % | білий |
| Назва Event, великими літерами | Medium | 32 / 108.5 % | 18.2 / 108.5 % | білий |
| «More» в Event | SemiBold | 24 / 146.5 % | 13.6 / 146.5 % | `#D9D9D9` |
| Контакти | Medium | 32 / 132 % | 21.4 / 132 % | білий |
| Значок «45%» | Medium | 55.3 / 146.5 % | немає | білий |
| Значок «WE HAVE» | Medium | 32 і 38.8 / 86.5 % | 17.7–18.6 / 86.5 % | білий |
| Footer: логотип | ExtraBold | 37.6 / 109.5 % | 25.8 / 109.5 % | градієнт заголовків |
| Footer: назва колонки | Regular | 20 / auto | 15 / auto | `#BBB3B3` |
| Footer: посилання | Regular | 20 / auto | 15 / auto | `#BBB3B3`, 43 % |
| Footer: телефон | Medium | 26 / auto | 16 / auto | у макеті градієнт; для контрасту `coffee-300` |

### Розташування: 1512 px

| Секція | Елемент | x, y | Розмір |
|---|---|---|---|
| Шапка | логотип | 130, 48 | 195 × 41 |
| | Home / Select / Shop | 419 / 572 / 728, 57 | висота 23 |
| Hero | заголовок у два рядки | 130, 169 | 543 × 176 |
| | опис | 134, 399 | 570 × 66 |
| | «Select a coffee» / «More» | 130 / 480, 519 | 333 × 75 / 168 × 75 |
| | показники, крок 173 | 130, 648 | 127 × 127 |
| | стакан, нахилений | 859, 156 | 468 × 629 |
| | значок «45%», поверх стакана справа вгорі | 1073, 105 | 258 × 258, повернутий |
| Переваги | світла картка, радіус 46 | 247, 886 | 1029 × 372 |
| | три колонки: зображення, назва, опис | центри 415 / 751 / 1093 | зображення y 927–940, назва y 1100, опис y 1156 |
| | кавове коло під зображенням | 342 / 678 / 1021, 940 | 148 × 148 |
| | значок «WE HAVE», лівий верхній кут картки | 161, 798 | 202 × 202 |
| We make delicious | фото ліворуч, підкладка зсунута вліво й униз | 137, 1393 | 465 × 684, підкладка починається з x 92 |
| | значок «WE HAVE» на правому верхньому куті фото | 395, 1358 | 245 × 245 |
| | заголовок | 929, 1423 | 411 × 161 |
| | опис | 929, 1647 | 457 × 99 |
| | розмите фото під кнопкою | 929, 1809 | 447 × 275 |
| | «Cooking Process» з трикутником play | 990, 1909 | 326 × 75 |
| Products | заголовок ліворуч | 130, 2213 | 392 × 164 |
| | опис праворуч від заголовка | 594, 2230 | 444 × 132 |
| | картки, крок 331, радіус 29 | 124 / 455 / 786, 2440 | 277 × 554 |
| | кнопка «далі», квадрат із заокругленням | 1117, 2675 | 84 × 84 |
| Events | опис ліворуч | 487, 3117 | 457 × 99 |
| | заголовок праворуч | 1016, 3094 | 366 × 176 |
| | перший ряд, 2 картки, радіус 30 | 130 / 767, 3324 | 615 × 260 |
| | другий ряд, 3 картки, радіус 30 | 130 / 555 / 981, 3608 | 401 × 260 |
| Contacts | заголовок | 130, 4017 | 365 × 176 |
| | опис | 134, 4245 | 387 × 99 |
| | Instagram / телефон: іконка, текст з x 205 | 134, 4400 / 137, 4485 | 57 × 57 / 44 × 44 |
| | фото праворуч, підкладка зсунута вправо й униз | 985, 4017 | 354 × 521, підкладка до x 1372 |
| | значок «WE HAVE» на лівому верхньому куті фото | 896, 3948 | 245 × 245 |
| Footer | підкладка на всю ширину | 0, 4673 | 1512 × 333 |
| | логотип / телефон | 121, 4711 / 124, 4929 | |
| | п'ять колонок посилань, крок рядка 32 | 423 / 556 / 732 / 934 / 1082, 4720 | |
| | «вгору» / Instagram | 1292, 4711 / 1330, 4924 | 84 × 84 / 46 × 46 |

Усередині картки Product (від її верхнього лівого кута): коло 186 на y 54, стакан від y 11, назва y 271, опис y 327, ціна й об'єм y 400–413, кнопка 186 × 54 на y 467. Вміст відцентровано, ціна ліворуч, об'єм праворуч.
Усередині картки Event: назва зліва вгорі (27, 44), «More» 168 × 75 на (27, 158). Рамки немає, фото займає всю картку.

### Розташування: 428 px

| Секція | Елемент | x, y | Розмір |
|---|---|---|---|
| Шапка | логотип | 25, 34 | 114 × 24 |
| | «бургер», три лінії по 2.2 | 360, 36 | 43 × 18 |
| Hero | спершу стакан | 81, 95 | 256 × 344 |
| | значок поверх стакана | 211, 58 | 141 × 141 |
| | заголовок | 25, 465 | 336 × 106 |
| | опис | 27, 607 | 352 × 40 |
| | «Select a coffee» / «More» | 25 / 259, 683 | 223 × 50 / 113 × 50 |
| | показники, крок 116 | 25, 769 | 85 × 80 |
| Переваги | вертикальна картка, радіус 26.7 | 105, 913 | 219 × 603 |
| | три блоки один під одним | назви y 1034 / 1229 / 1429 | коло 87 × 87 |
| | значок «WE HAVE» на правому верхньому куті | 254, 849 | 118 × 119 |
| We make delicious | спершу фото | 39, 1585 | 163 × 240 |
| | значок окремо праворуч | 260, 1633 | 112 × 112 |
| | заголовок / опис | 23, 1886 / 24, 2017 | 244 × 95 / 319 × 69 |
| | розмите фото / «Cooking Process» | 25, 2124 / 56, 2183 | 256 × 163 / 193 × 44 |
| Products | заголовок / опис | 24, 2351 / 24, 2496 | 260 × 109 / 258 × 66 |
| | картка, крок 219, радіус 19.2; попередня видна зліва | 86, 2604 | 183 × 366 |
| | кнопка «далі» | 305, 2759 | 56 × 56 |
| Events | заголовок / опис, зсунуті вправо | 100, 3034 / 100, 3186 | 273 × 116 / 289 × 69 |
| | перший ряд, радіус 17, виходить за правий край | 93 / 455, 3293 | 349 × 148 |
| | другий ряд, виходить за правий край | 93 / 335 / 576, 3454 | 228 × 148 |
| | кнопка «назад» | 20, 3420 | 56 × 56 |
| Contacts | спершу фото праворуч, значок ліворуч | 227, 3666 / 62, 3727 | 160 × 235 / 112 × 112 |
| | заголовок / опис | 25, 3961 / 28, 4103 | 219 × 106 / 320 × 69 |
| | Instagram / телефон, текст з x 75 | 28, 4200 / 30, 4257 | 38 × 38 / 29 × 29 |
| Footer | підкладка | 0, 4351 | 428 × 368, на 6 px виходить за фрейм |
| | логотип / «вгору» | 25, 4385 / 350, 4372 | «вгору» 53 × 53 |
| | колонки: три в першому ряду, дві в другому, крок рядка 26 | 25 / 154 / 315, 4461; 25 / 154, 4560 | |
| | телефон / Instagram | 25, 4672 / 372, 4666 | Instagram 32 × 32 |

Усередині картки Product: коло 121 на y 38, стакан від y 11, назва y 179, опис y 216, ціна й об'єм y 264–273, кнопка 123 × 36 на y 308.
Усередині картки Event: назва (15, 25), «More» 95 × 42 на (15, 90).

### Форма й декор

| Місце в макеті | Що робимо |
|---|---|
| Основні кнопки | градієнт `coffee-500` → `coffee-700`, повне заокруглення |
| «More» у hero | фон `#121517`, рамка 1 px `#D9D9D9`, що згасає до прозорого |
| Звичайна картка Product | рамка 1.4 px: `#D9D9D9`, у середині майже прозорий |
| Картка Product при наведенні й фокусі | рамка 1.5 px `coffee-500` |
| Картка переваг | градієнт `#FFFFFF` → `#E5E5E5` → `#FBFBFB`, тінь |
| Зубчасті значки, кола під зображеннями | `coffee-500` → `coffee-700`, текст білий |
| Підкладки фото | `coffee-600` |
| Стрілки каруселі та «вгору» | рамка 1.5 px `coffee-500`, стрілка `coffee-300` |
| Іконки Instagram і телефону | `coffee-300` |
| Світіння | розмиті еліпси 200–400 px, blur 100–175 px: `coffee-900` і `#D9D9D9` з непрозорістю 12–30 % |
| Хвилі | три паралельні білі лінії по 1.4 px: hero, We make, ліворуч від Events, Contacts |

### Тексти

Остаточні тексти після рішень користувача (2026-12-29): мову макета виправлено, застарілі роки й згадки про знижку прибрано.

| Місце | Текст |
|---|---|
| Навігація | Home, Select, Shop |
| Hero: заголовок | New Cafe / by **Star Coffee** |
| Hero: опис | Take time to enjoy the most harmonious drinks at the new Star Coffee. |
| Hero: кнопки | Select a coffee; More |
| Hero: показники | 9k+ Premium Guests; 2k+ Happy Customers; 28+ Awards Won |
| Значки | 45% на обох ширинах; WE HAVE (переваги, We make delicious, Contacts) |
| Tasty | We have the most delicious coffee |
| Fast | Our cafe will serve you quickly |
| Available | Our cafe serves coffee at the most pleasant prices |
| We make: заголовок | We make / **delicious** |
| We make: опис | We have already made more than 100,000 orders for you and your loved ones, and every cup is brewed with care. |
| We make: кнопка | Cooking Process |
| Products: заголовок | Our New / **Products** |
| Products: опис | Find your favourite: from a short, intense espresso to a soft, milky latte. |
| Product: кнопка | Buy Product |
| Events: заголовок | Our New / **Events** |
| Events: опис | Special offers, tours and good company: see what is going on at Star Coffee. |
| Event: кнопка | More |
| Неактивні кнопки | дрібний підпис «Coming soon» під кнопкою |
| Contacts: заголовок | Our / **Contacts** |
| Contacts: опис | Questions or ideas? Message us or give us a call. |
| Contacts: дані | @starcoffee.demo; +1-202-555-0100 |
| Footer | однакові посилання на обох ширинах, лише на наявні секції: Home, Advantages, We make, Products, Events, Contacts |

### Приклади Product

| Порядок | Назва | Опис | Ціна | Об'єм | Зображення |
|---|---|---|---|---|---|
| 1 | Espresso | A short, intense shot with a caramel finish. | $2.50 (250) | 40 ml | `products/cup-white.webp` |
| 2 | Americano | Espresso with hot water, smooth and light. | $3.25 (325) | 330 ml | `products/cup-brown.webp` |
| 3 | Latte | Mild espresso with plenty of steamed milk. | $4.50 (450) | 350 ml | `products/cup-kraft.webp` |
| 4 | Cappuccino | Espresso with steamed milk and thick foam. | $4.00 (400) | 250 ml | `products/cup-cream.webp` |

### Приклади Event

| Порядок | Назва | Опис | Картка на 1512 px |
|---|---|---|---|
| 1 | Two coffees for the price of one | Bring a friend and share the second cup. | 615 × 260 |
| 2 | Kitchen tour | See how we roast and brew. | 615 × 260 |
| 3 | Buy three coffees, get one free | Your fourth cup is on us. | 401 × 260 |
| 4 | Our Instagram | Follow us for new drinks and events. | 401 × 260 |
| 5 | Why choose us? | Meet the people behind your coffee. | 401 × 260 |

### Відмінності від макета

Рішення користувача (2026-12-29). Вони мають перевагу над вимірами вище.

- Ціна у форматі `$7.45`.
- Мобільний текст не дрібніший за 14 px.
- Відкрите мобільне меню: панель під шапкою на фоні `ink-950` з трьома посиланнями.
- Карусель починається з першого Product, показаного повністю; є кнопки «назад» і «далі» в одному стилі.
- Кавова рамка картки Product з'являється при наведенні й фокусі, окремого виділеного Product немає.
- Опис Event показуємо дрібно під назвою.
- На мобільному картки Event стоять одна під одною, без стрілки.
- Посилання footer мають колір `gray-400` без прозорості.
- У стаканів hero і Product вирізаємо фон; якщо вийде негарно, обрізаємо фото за колом.

## Зображення

Файли лежать у `public/images/`. Кожне фото переглянуто: символіки Starbucks і зелених предметів немає. Зеленкуватих пікселів щонайбільше 0.084 % (`events/free-coffee.jpg`), у решті файлів до 0.01 %: це кольорова облямівка відблисків на металі, склі й посуді та жовтуваті значки на екрані телефона (`events/instagram.jpg`). Зеленкуватим вважаємо піксель, у якому найбільший канал зелений і більший за 40, різниця між найбільшим і найменшим каналами понад 25, а відтінок від 70° до 175°.

- **Unsplash**: [Unsplash License](https://unsplash.com/license), вільне використання, зокрема комерційне, автора вказувати не обов'язково. Фото з Unsplash+ не беремо.
- **Fluent Emoji**: [MIT License](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE), © Microsoft Corporation. Текст ліцензії: `public/images/advantages/LICENSE.txt`.

| Місце | Файл у `public/images/` | Що на фото | Джерело | Автор |
|---|---|---|---|---|
| Hero | `hero/cup.jpg` | нахилений білий стакан із чорною кришкою | [FWIV8I2h-s0](https://unsplash.com/photos/a-white-coffee-cup-with-a-black-lid-FWIV8I2h-s0) | Ambo Ampeng |
| Tasty | `advantages/tasty.png` | коричневе 3D-серце | [Brown heart](https://github.com/microsoft/fluentui-emoji/blob/main/assets/Brown%20heart/3D/brown_heart_3d.png) | Microsoft |
| Fast | `advantages/fast.png` | 3D-ракета | [Rocket](https://github.com/microsoft/fluentui-emoji/blob/main/assets/Rocket/3D/rocket_3d.png) | Microsoft |
| Available | `advantages/available.png` | 3D-монета, у макеті гаманець | [Coin](https://github.com/microsoft/fluentui-emoji/blob/main/assets/Coin/3D/coin_3d.png) | Microsoft |
| We make delicious | `make/interior.jpg` | стійка біля вікна, чашка | [2c80smWge9Y](https://unsplash.com/photos/cup-filled-with-coffee-frother-on-saucer-2c80smWge9Y) | Kari Shea |
| Cooking Process | `make/process.jpg` | еспресо стікає з холдера | [Y8Lb5wB7Ym0](https://unsplash.com/photos/fresh-espresso-pouring-from-machine-into-cup-Y8Lb5wB7Ym0) | Scott K |
| Espresso | `products/cup-white.jpg` | білий стакан із чорною кришкою | [n8YZ00cIcB8](https://unsplash.com/photos/coffee-cup-with-black-lid-n8YZ00cIcB8) | Mockup Graphics |
| Americano | `products/cup-brown.jpg` | коричневий стакан із чорною кришкою | [P4JxJuVGX5A](https://unsplash.com/photos/brown-and-black-paper-cup-P4JxJuVGX5A) | Ceyda Çiftci |
| Latte | `products/cup-kraft.jpg` | крафтовий стакан із білою кришкою | [3_HqNI5GAEo](https://unsplash.com/photos/a-cup-of-coffee-sitting-on-top-of-a-table-3_HqNI5GAEo) | Glen Carrie |
| Cappuccino | `products/cup-cream.jpg` | кремовий стакан на бежевому | [c1jSLqPWjQ8](https://unsplash.com/photos/a-white-coffee-cup-with-a-black-lid-c1jSLqPWjQ8) | Clair |
| Event 1 | `events/two-coffee.jpg` | дві чашки на дерев'яному столі | [r9YeELy5TK0](https://unsplash.com/photos/two-cups-of-coffee-with-saucer-on-table-r9YeELy5TK0) | Angela Bailey |
| Event 2 | `events/kitchen-tour.jpg` | еспресо ллється в мірну склянку | [akovy1NynUA](https://unsplash.com/photos/espresso-being-poured-into-a-glass-beaker-akovy1NynUA) | User_Pascal |
| Event 3 | `events/free-coffee.jpg` | кава ллється в темну чашку | [_cZE9aqThds](https://unsplash.com/photos/espresso-shot-pouring-into-a-dark-cup-creating-ripples-_cZE9aqThds) | Faris Ristiansyah |
| Event 4 | `events/instagram.jpg` | каву знімають на телефон | [Qw7Kds8A6ds](https://unsplash.com/photos/person-capturing-coffee-cup-Qw7Kds8A6ds) | Ioana Han |
| Event 5 | `events/choose-us.jpg` | чашка на темному дерев'яному столі | [D4cnoNz25Qg](https://unsplash.com/photos/a-cup-of-coffee-sitting-on-top-of-a-wooden-table-D4cnoNz25Qg) | Mohammad Dadkhah |
| Contacts | `contacts/building.jpg` | цегляний фасад із гірляндами | [f6EPF5sqGfc](https://unsplash.com/photos/strings-of-lights-hang-in-front-of-brick-building-f6EPF5sqGfc) | Alexandr Popadin |

У макеті стакани в hero і картках вирізані, без фону. У підібраних фото фон є, його вирізаємо. Стакан hero вирізано: сторінка показує `hero/cup.webp`, оригінал лежить поруч. Стакани Product уже вирізано: поруч із кожним оригіналом `products/cup-*.jpg` лежить `cup-*.webp` з прозорим фоном, саме його показує картка. Фото Event у макеті темні, тож підібрані світліші треба затемнити, щоб білий текст читався. Іконки Instagram, телефону й стрілок малюємо як SVG у коді.
