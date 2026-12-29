import { getEvents, getProducts } from "@/catalog";

export default async function Page() {
  const [products, events] = await Promise.all([getProducts(), getEvents()]);

  return (
    <main>
      <h1>Star Coffee</h1>

      <h2 id="products">Products</h2>
      <ul aria-labelledby="products">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>

      <h2 id="events">Events</h2>
      <ul aria-labelledby="events">
        {events.map((event) => (
          <li key={event.id}>{event.name}</li>
        ))}
      </ul>
    </main>
  );
}
