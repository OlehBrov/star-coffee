import { getEvents } from "@/catalog";
import { Waves } from "@/ui/waves";
import { EventCard } from "./event-card";
import { FromCatalog } from "./from-catalog";

export function Events() {
  return (
    <section id="events" aria-labelledby="events-heading" className="relative isolate">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[140px] left-[5%] size-[200px] rounded-full bg-coffee-900 blur-[100px] lg:top-[180px] lg:size-[400px]" />
        <Waves className="top-10 left-0 h-[120px] w-1/5 opacity-60 mask-r-from-80% max-[427px]:hidden lg:max-xl:hidden lg:top-[60px] lg:h-[220px] lg:w-[30%]" />
      </div>

      <div className="mx-auto max-w-[1512px] px-6 py-9 lg:px-16 xl:px-[130px]">
        {/* Заголовок праворуч, опис ліворуч від нього; на мобільному обидва зсунуті вправо. */}
        <div className="ml-auto flex w-[304px] max-w-full flex-col gap-9 lg:w-auto lg:flex-row-reverse lg:items-center lg:gap-[72px]">
          <h2
            id="events-heading"
            className="shrink-0 text-[53.1px] leading-[1.095] font-extrabold tracking-[-0.03em] lg:min-w-[366px] lg:text-[80px]"
          >
            <span className="block">Our New</span>{" "}
            <span className="block text-accent-gradient">Events</span>
          </h2>
          <p className="max-w-[289px] text-sm leading-[1.635] tracking-[-0.02em] text-gray-200 lg:max-w-[457px] lg:text-xl">
            Special offers, tours and good company: see what is going on at Star Coffee.
          </p>
        </div>

        <FromCatalog
          load={getEvents}
          loadingMessage="Loading events…"
          loadingClassName="min-h-[909px] lg:min-h-[606px]"
          emptyMessage="There are no events yet. Please check back soon."
          errorMessage="We couldn't load our events. Please try again later."
        >
          {(events) => (
            <ul
              aria-labelledby="events-heading"
              className="mt-10 flex flex-col gap-4 lg:mt-[54px] lg:flex-row lg:flex-wrap lg:gap-6"
            >
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </ul>
          )}
        </FromCatalog>
      </div>
    </section>
  );
}
