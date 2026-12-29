import Image from "next/image";
import { contactDetails } from "@/contact-details";
import { WeHaveBadge } from "@/ui/badge";
import { InstagramIcon, PhoneIcon } from "@/ui/contact-icons";
import { Waves } from "@/ui/waves";

export function Contacts() {
  const { instagram, phone } = contactDetails;

  return (
    <section id="contacts" aria-labelledby="contacts-heading" className="relative isolate">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[140px] right-[8%] size-[200px] rounded-full bg-coffee-900 blur-[100px] lg:top-[150px] lg:size-[400px]" />
        <Waves className="top-[110px] left-0 h-[120px] w-full opacity-60 lg:top-[260px] lg:left-[44%] lg:h-[280px] lg:w-[56%] lg:mask-l-from-80%" />
      </div>

      <div className="mx-auto flex max-w-[1512px] flex-col px-6 pt-7 pb-[65px] lg:flex-row lg:justify-between lg:gap-12 lg:px-16 lg:pt-[113px] lg:pb-[135px] xl:pr-[173px] xl:pl-[130px]">
        <div>
          <h2
            id="contacts-heading"
            className="text-5xl leading-[1.095] font-extrabold tracking-[-0.03em] lg:text-[80px]"
          >
            <span className="block">Our</span>{" "}
            <span className="block text-accent-gradient">Contacts</span>
          </h2>
          <p className="mt-9 max-w-[320px] text-sm leading-[1.635] tracking-[-0.02em] text-gray-200 lg:mt-[52px] lg:ml-1 lg:max-w-[387px] lg:text-xl">
            Questions or ideas? Message us or give us a call.
          </p>

          <ul className="mt-7 flex flex-col gap-[14px] text-[21.4px] leading-[1.32] font-medium lg:mt-14 lg:ml-1 lg:gap-[22px] lg:text-[32px]">
            <li className="flex min-h-[38px] items-center gap-[13px] lg:min-h-[57px] lg:gap-[14px]">
              <InstagramIcon className="size-[38px] lg:size-[57px]" />
              <span className="sr-only">Instagram:</span> <span>{instagram}</span>
            </li>
            <li className="flex min-h-[38px] items-center gap-[13px] lg:min-h-[57px] lg:gap-[14px]">
              <span className="flex w-[38px] shrink-0 justify-center lg:w-[57px]">
                <PhoneIcon className="size-[29px] lg:size-11" />
              </span>
              <span className="sr-only">Phone:</span>{" "}
              <a
                href={phone.href}
                className="rounded-sm hover:text-coffee-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee-300"
              >
                {phone.text}
              </a>
            </li>
          </ul>
        </div>

        {/* На мобільному фото стоїть над заголовком, а значок ліворуч від нього. */}
        <div className="relative order-first mb-[60px] flex max-w-[363px] items-center justify-between pl-[38px] lg:order-none lg:mb-0 lg:block lg:w-[354px] lg:shrink-0 lg:pl-0">
          <WeHaveBadge className="relative size-[112px] -rotate-12 text-[17.7px] lg:absolute lg:-top-[69px] lg:-left-[89px] lg:z-10 lg:size-[245px] lg:text-[38.8px]" />
          <div className="relative h-[235px] w-[160px] lg:h-[521px] lg:w-full">
            <div className="absolute top-[15px] -right-[15px] -bottom-[15px] left-[15px] rounded-[16px] bg-coffee-600 lg:top-[33px] lg:-right-[33px] lg:-bottom-[33px] lg:left-[33px] lg:rounded-[30px]" />
            <Image
              src="/images/contacts/building.jpg"
              alt="Brick building with strings of lights"
              fill
              sizes="(min-width: 1024px) 354px, 160px"
              className="rounded-[16px] object-cover lg:rounded-[30px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
