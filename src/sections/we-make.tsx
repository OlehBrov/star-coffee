import Image from "next/image";
import { WeHaveBadge } from "@/ui/badge";
import { ComingSoonButton } from "@/ui/coming-soon-button";
import { Waves } from "@/ui/waves";

export function WeMake() {
  return (
    <section id="we-make" aria-labelledby="we-make-heading" className="relative isolate">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[150px] right-[10%] size-[250px] rounded-full bg-coffee-900 blur-[100px] lg:top-[200px] lg:size-[400px]" />
        <Waves className="top-[120px] left-0 h-[140px] w-full opacity-60 mask-r-from-80% lg:top-[300px] lg:h-[300px] lg:w-[51%] xl:w-[60%]" />
      </div>

      <div className="mx-auto grid max-w-[1512px] px-6 pt-[69px] lg:grid-cols-[minmax(0,465px)_minmax(0,457px)] lg:justify-between lg:gap-12 lg:px-16 lg:pt-[135px] lg:pb-[65px] xl:pr-[126px] xl:pl-[137px]">
        <div className="relative flex max-w-[348px] items-center justify-between pl-[15px] lg:block lg:max-w-none lg:self-start lg:pl-0">
          <div className="relative h-[240px] w-[163px] lg:aspect-[465/684] lg:h-auto lg:w-full">
            <div className="absolute top-[15px] right-[15px] -bottom-[15px] -left-[15px] rounded-[16px] bg-coffee-600 lg:top-[45px] lg:right-[45px] lg:-bottom-[45px] lg:-left-[45px] lg:rounded-[30px]" />
            <Image
              src="/images/make/interior.jpg"
              alt="Latte on a wooden counter by the window"
              fill
              sizes="(min-width: 1024px) 465px, 163px"
              className="rounded-[16px] object-cover lg:rounded-[30px]"
            />
          </div>
          <WeHaveBadge className="relative size-[112px] rotate-12 text-[17.7px] lg:absolute lg:-top-[35px] lg:-right-[38px] lg:size-[245px] lg:text-[38.8px]" />
        </div>

        <div className="mt-[61px] lg:mt-[30px]">
          <h2
            id="we-make-heading"
            className="text-5xl leading-[1.095] font-extrabold tracking-[-0.03em] lg:text-[80px]"
          >
            <span className="block whitespace-nowrap">We make</span>{" "}
            <span className="block text-accent-gradient">delicious</span>
          </h2>
          <p className="mt-9 max-w-[319px] text-sm leading-[1.635] tracking-[-0.02em] text-gray-200 lg:mt-12 lg:max-w-none lg:text-xl">
            We have already made more than 100,000 orders for you and your loved ones, and every cup
            is brewed with care.
          </p>

          <div className="relative mt-[38px] flex h-[163px] w-[256px] flex-col items-center pt-[59px] lg:mt-[63px] lg:h-[275px] lg:w-full lg:max-w-[447px] lg:pt-[100px]">
            <Image
              src="/images/make/process.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 447px, 256px"
              className="-z-10 rounded-[16px] object-cover blur-[6px] brightness-40 lg:rounded-[30px]"
            />
            <ComingSoonButton
              className="flex h-11 w-[193px] items-center justify-center gap-2 text-[14.2px] tracking-[-0.02em] lg:h-[75px] lg:w-[326px] lg:gap-4 lg:text-2xl"
              captionClassName="lg:mt-2"
            >
              Cooking Process
              <svg aria-hidden="true" viewBox="0 0 20 22" className="w-3 fill-current lg:w-5">
                <path d="M1 2.7v16.6c0 1.3 1.4 2.1 2.5 1.4l14-8.3c1-.6 1-2.2 0-2.8l-14-8.3C2.4.6 1 1.4 1 2.7Z" />
              </svg>
            </ComingSoonButton>
          </div>
        </div>
      </div>
    </section>
  );
}
