import { getEvents } from "@/catalog";
import { Advantages } from "@/sections/advantages";
import { FromCatalog } from "@/sections/from-catalog";
import { Header } from "@/sections/header";
import { Hero } from "@/sections/hero";
import { Products } from "@/sections/products";
import { WeMake } from "@/sections/we-make";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Advantages />
        <WeMake />
        <Products />

        <h2 id="events">Events</h2>
        <FromCatalog
          load={getEvents}
          loadingMessage="Loading events…"
          emptyMessage="There are no events yet. Please check back soon."
          errorMessage="We couldn't load our events. Please try again later."
        >
          {(events) => (
            <ul aria-labelledby="events">
              {events.map((event) => (
                <li key={event.id}>{event.name}</li>
              ))}
            </ul>
          )}
        </FromCatalog>
      </main>
    </>
  );
}
