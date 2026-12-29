import "../load-env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

// Приклади Product і Event із docs/DESIGN.md.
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
    id: "demo-event-two-coffee",
    name: "Two coffees for the price of one",
    description: "Bring a friend and share the second cup.",
    imagePath: "/images/events/two-coffee.jpg",
    imageAlt: "Two cups of latte on a wooden table",
    displayOrder: 1,
  },
  {
    id: "demo-event-kitchen-tour",
    name: "Kitchen tour",
    description: "See how we roast and brew.",
    imagePath: "/images/events/kitchen-tour.jpg",
    imageAlt: "Espresso pouring into a measuring glass",
    displayOrder: 2,
  },
  {
    id: "demo-event-free-coffee",
    name: "Buy three coffees, get one free",
    description: "Your fourth cup is on us.",
    imagePath: "/images/events/free-coffee.jpg",
    imageAlt: "Coffee pouring into a dark cup",
    displayOrder: 3,
  },
  {
    id: "demo-event-instagram",
    name: "Our Instagram",
    description: "Follow us for new drinks and events.",
    imagePath: "/images/events/instagram.jpg",
    imageAlt: "Person photographing a cup of coffee with a phone",
    displayOrder: 4,
  },
  {
    id: "demo-event-choose-us",
    name: "Why choose us?",
    description: "Meet the people behind your coffee.",
    imagePath: "/images/events/choose-us.jpg",
    imageAlt: "Cup of latte on a dark wooden table",
    displayOrder: 5,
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
