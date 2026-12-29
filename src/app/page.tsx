import { getEvents, getProducts } from "@/catalog";
import { Advantages } from "@/sections/advantages";
import { Header } from "@/sections/header";
import { Hero } from "@/sections/hero";
import { Products } from "@/sections/products";
import { WeMake } from "@/sections/we-make";

export default async function Page() {
  const [products, events] = await Promise.all([getProducts(), getEvents()]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Advantages />
        <WeMake />
        <Products products={products} />

        <h2 id="events">Events</h2>
        <ul aria-labelledby="events">
          {events.map((event) => (
            <li key={event.id}>{event.name}</li>
          ))}
        </ul>
      </main>
    </>
  );
}
