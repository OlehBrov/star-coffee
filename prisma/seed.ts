import "../load-env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

// Приклади Product із docs/DESIGN.md.
// Event тимчасові: приклади з макета з'являться в задачі 08, файлів зображень ще немає.
// Сталі id не дають повторному запуску створити дублікати.
const products = [
  {
    id: "demo-product-espresso",
    name: "Espresso",
    description: "A short, intense shot with a caramel finish.",
    price: 250,
    volumeMl: 40,
    imagePath: "/images/products/cup-white.webp",
    imageAlt: "White paper cup with a black lid",
    displayOrder: 1,
  },
  {
    id: "demo-product-americano",
    name: "Americano",
    description: "Espresso with hot water, smooth and light.",
    price: 325,
    volumeMl: 330,
    imagePath: "/images/products/cup-brown.webp",
    imageAlt: "Brown paper cup with a black lid",
    displayOrder: 2,
  },
  {
    id: "demo-product-latte",
    name: "Latte",
    description: "Mild espresso with plenty of steamed milk.",
    price: 450,
    volumeMl: 350,
    imagePath: "/images/products/cup-kraft.webp",
    imageAlt: "Kraft paper cup with a white lid",
    displayOrder: 3,
  },
  {
    id: "demo-product-cappuccino",
    name: "Cappuccino",
    description: "Espresso with steamed milk and thick foam.",
    price: 400,
    volumeMl: 250,
    imagePath: "/images/products/cup-cream.webp",
    imageAlt: "Cream paper cup with a black lid",
    displayOrder: 4,
  },
];

const events = [
  {
    id: "demo-event-tasting",
    name: "Coffee Tasting",
    description: "Compare beans from three regions with our barista.",
    imagePath: "/images/events/tasting.jpg",
    imageAlt: "Cups prepared for a coffee tasting",
    displayOrder: 1,
  },
  {
    id: "demo-event-latte-art",
    name: "Latte Art Workshop",
    description: "Learn to pour your first heart and rosetta.",
    imagePath: "/images/events/latte-art.jpg",
    imageAlt: "Barista pouring latte art",
    displayOrder: 2,
  },
];

const connectionString = process.env.DATABASE_URL_UNPOOLED;
if (!connectionString) {
  throw new Error("DATABASE_URL_UNPOOLED не задано.");
}

const database = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

try {
  // Наявні записи не чіпаємо, щоб не затерти зміни власника.
  const [addedProducts, addedEvents] = await database.$transaction([
    database.product.createMany({ data: products, skipDuplicates: true }),
    database.event.createMany({ data: events, skipDuplicates: true }),
  ]);
  console.log(`Додано Product: ${addedProducts.count}, Event: ${addedEvents.count}`);
} finally {
  await database.$disconnect();
}
