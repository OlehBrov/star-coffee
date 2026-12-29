# Star Coffee

Мова предметної області демонстраційної кав'ярні: каталог, кошик і покупка.

## Люди

**Guest**:
Відвідувач, який не увійшов в акаунт.
_Avoid_: Anonymous, Visitor

**Customer**:
Людина з акаунтом, яка може оформити замовлення.
_Avoid_: User, Client, Account

## Каталог

**Product**:
Напій, який можна купити, з назвою, описом, ціною та об'ємом.
_Avoid_: Item, Good, Coffee

**Event**:
Акція або подія кав'ярні, про яку розповідає сайт. Її не купують.
_Avoid_: Promo, News

## Покупка

**Cart**:
Товари, відібрані для майбутньої покупки. Ще нічого не куплено.
_Avoid_: Basket, Bag

**Cart Item**:
Один Product у Cart разом із кількістю.

**Order**:
Оформлена покупка Customer.
_Avoid_: Purchase, Transaction

**Order Item**:
Один Product в Order з кількістю та ціною на момент покупки.
