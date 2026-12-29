import Image from "next/image";
import { Badge } from "@/ui/badge";
import { Waves } from "@/ui/waves";

const figures = [
  { value: "9k", caption: "Premium Guests" },
  { value: "2k", caption: "Happy Customers" },
  { value: "28", caption: "Awards Won" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-24 right-0 size-[300px] rounded-full bg-coffee-900 blur-[100px] lg:top-40 lg:right-[12%] lg:size-[400px]" />
        <div className="absolute top-20 left-[35%] size-[200px] rounded-full bg-gray-200/12 blur-[100px]" />
        <Waves className="top-44 left-0 h-[180px] w-full opacity-60 lg:top-[330px] lg:left-[64%] lg:h-[300px] lg:w-[36%] lg:mask-l-from-80% xl:left-[42%] xl:w-[58%]" />
      </div>

      {/* Верхній відступ враховує місце для шапки. */}
      <div className="mx-auto flex max-w-[1512px] flex-col px-6 pt-[95px] lg:flex-row lg:justify-between lg:gap-8 lg:px-16 lg:pt-[156px] xl:px-[130px]">
        <div className="lg:pt-[13px]">
          <h1
            id="hero-heading"
            className="text-5xl leading-[1.095] font-extrabold tracking-[-0.03em] lg:text-[80px] lg:whitespace-nowrap"
          >
            <span className="block">New Cafe</span>{" "}
            <span className="block">
              by <span className="text-accent-gradient">Star Coffee</span>
            </span>
          </h1>
          <p className="mt-9 max-w-[352px] text-sm leading-[1.635] tracking-[-0.02em] text-gray-200 lg:mt-[54px] lg:ml-1 lg:max-w-[570px] lg:text-xl">
            Take time to enjoy the most harmonious drinks at the new Star Coffee.
          </p>

          <div className="mt-9 flex gap-[11px] text-base leading-[1.465] tracking-[-0.02em] lg:mt-[54px] lg:gap-[17px] lg:text-2xl lg:leading-[1.465]">
            <a
              href="#products"
              className="flex h-[50px] w-[223px] items-center justify-center rounded-full bg-linear-to-r from-coffee-500 to-coffee-700 font-semibold hover:from-coffee-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-300 lg:h-[75px] lg:w-[333px]"
            >
              Select a coffee
            </a>
            <a
              href="#advantages"
              className="flex h-[50px] w-[113px] items-center justify-center rounded-full text-gray-200 frame-fading-out hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-300 lg:h-[75px] lg:w-[168px]"
            >
              More
            </a>
          </div>

          <ul className="mt-9 grid max-w-[348px] grid-cols-3 tracking-[-0.02em] lg:mt-[54px] lg:max-w-[519px]">
            {figures.map(({ value, caption }) => (
              <li key={caption}>
                <p className="text-[41.5px] leading-[1.095] tracking-[-0.03em] lg:text-[62px]">
                  {value}
                  <span className="text-accent-gradient">+</span>
                </p>
                <p className="w-min text-sm leading-[1.445] text-gray-200 lg:text-xl">{caption}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* На мобільному стакан стоїть над заголовком. */}
        <div className="relative order-first mb-[26px] h-[344px] w-[256px] self-center lg:order-none lg:mb-0 lg:aspect-[468/629] lg:h-auto lg:w-[468px] lg:shrink lg:self-start xl:mr-[55px]">
          <Image
            src="/images/hero/cup.webp"
            alt="White coffee cup with a black lid"
            fill
            preload
            sizes="(min-width: 1024px) 468px, 256px"
            className="object-contain"
          />
          <Badge className="absolute top-[-37px] right-[-15px] size-[141px] rotate-12 text-[30px] lg:top-[-8%] lg:right-[-4px] lg:aspect-square lg:h-auto lg:w-[55%] lg:text-[36px] xl:text-[55.3px]">
            45%
          </Badge>
        </div>
      </div>
    </section>
  );
}
