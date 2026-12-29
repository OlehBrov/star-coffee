import Image from "next/image";
import type { Event } from "@/catalog";
import { ComingSoonButton } from "@/ui/coming-soon-button";

export function EventCard({ event }: { event: Event }) {
  return (
    // Ряд заповнює flex-grow: за повної п'ятірки виходить 2 + 3 картки, як у макеті,
    // а за іншої кількості останній ряд розтягується на всю ширину.
    <li className="relative isolate flex min-h-[148px] min-w-0 flex-col items-start overflow-hidden rounded-[17px] px-[15px] pt-[25px] pb-4 tracking-[-0.02em] lg:min-h-[260px] lg:grow lg:basis-[30%] lg:rounded-[30px] lg:px-[27px] lg:pt-10 lg:pb-5 lg:nth-[5n+1]:basis-[45%] lg:nth-[5n+2]:basis-[45%]">
      <Image
        src={event.imagePath}
        alt={event.imageAlt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="-z-20 object-cover"
      />
      {/* Затемнення тримає контраст тексту від 4.5 навіть на білому фото. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink-900/85 to-ink-900/70" />

      <h3 className="text-[18.2px] leading-[1.085] font-medium text-balance wrap-anywhere uppercase lg:text-[32px]">
        {event.name}
      </h3>
      <p className="mt-1.5 mb-3 text-sm leading-[1.445] wrap-anywhere text-gray-200 lg:mb-4 lg:text-base">
        {event.description}
      </p>

      <ComingSoonButton className="mt-auto h-[42px] w-[95px] text-sm lg:h-[75px] lg:w-[168px] lg:text-2xl">
        More
      </ComingSoonButton>
    </li>
  );
}
