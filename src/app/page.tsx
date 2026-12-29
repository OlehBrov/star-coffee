import { getEvents, getProducts } from "@/catalog";
import { Products } from "@/sections/products";

export default async function Page() {
  const [products, events] = await Promise.all([getProducts(), getEvents()]);

  return (
    <main>
      <h1>Star Coffee</h1>

      <Products products={products} />

      <h2 id="events">Events</h2>
      <ul aria-labelledby="events">
        {events.map((event) => (
          <li key={event.id}>{event.name}</li>
        ))}
      </ul>
    </main>
  );
}
