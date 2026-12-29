import Image from "next/image";
import { WeHaveBadge } from "@/ui/badge";

const advantages = [
  {
    name: "Tasty",
    description: "We have the most delicious coffee",
    imagePath: "/images/advantages/tasty.png",
  },
  {
    name: "Fast",
    description: "Our cafe will serve you quickly",
    imagePath: "/images/advantages/fast.png",
  },
  {
    name: "Available",
    description: "Our cafe serves coffee at the most pleasant prices",
    imagePath: "/images/advantages/available.png",
  },
];

export function Advantages() {
  return (
    <section
      id="advantages"
      aria-labelledby="advantages-heading"
      className="mx-auto max-w-[1512px] scroll-mt-20 px-6 pt-16 lg:scroll-mt-28 lg:px-16 lg:pt-[101px] xl:px-[130px]"
    >
      {/* У макеті заголовка немає, але структура сторінки його потребує. */}
      <h2 id="advantages-heading" className="sr-only">
        Advantages
      </h2>

      <div className="relative mx-auto w-[219px] rounded-[26.7px] bg-linear-to-br from-white via-gray-100 to-gray-50 text-ink-900 shadow-[0_20px_60px] shadow-gray-200/15 lg:w-full lg:max-w-[1029px] lg:rounded-[46px]">
        <WeHaveBadge className="absolute top-[-64px] left-[149px] size-[118px] -rotate-12 text-[18.6px] text-white lg:-top-[88px] lg:-left-12 lg:size-[202px] lg:text-[32px] xl:-left-[86px]" />

        <ul
          aria-labelledby="advantages-heading"
          className="flex flex-col gap-8 px-4 pt-[34px] pb-8 text-center tracking-[-0.02em] lg:grid lg:min-h-[372px] lg:grid-cols-3 lg:gap-0 lg:px-0 lg:pt-[54px] lg:pb-6"
        >
          {advantages.map(({ name, description, imagePath }) => (
            <li key={name} className="flex flex-col items-center lg:px-5">
              <div className="relative size-[87px] rounded-full bg-linear-to-b from-coffee-500 to-coffee-700 lg:size-[148px]">
                <Image
                  src={imagePath}
                  alt=""
                  width={256}
                  height={256}
                  sizes="(min-width: 1024px) 140px, 82px"
                  className="absolute top-[-8%] left-[3%] w-[94%]"
                />
              </div>
              <h3 className="text-[18.6px] leading-[1.635] font-medium lg:mt-3 lg:text-[32px]">
                {name}
              </h3>
              <p className="text-sm leading-[1.635] text-ink-900/90 lg:mt-1 lg:text-xl">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
