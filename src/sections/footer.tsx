import { contactDetails } from "@/contact-details";
import { ArrowIcon, arrowFrame } from "@/ui/arrow";
import { InstagramIcon } from "@/ui/contact-icons";

const links = [
  { name: "Home", href: "#top" },
  { name: "Advantages", href: "#advantages" },
  { name: "We make", href: "#we-make" },
  { name: "Products", href: "#products" },
  { name: "Events", href: "#events" },
  { name: "Contacts", href: "#contacts" },
];

export function Footer() {
  const { instagram, phone } = contactDetails;

  return (
    <footer className="bg-ink-950">
      {/* Порядок у розмітці: логотип, «вгору», посилання, контакти. На desktop «вгору» стоїть праворуч від посилань. */}
      <div className="mx-auto grid max-w-[1512px] grid-cols-[1fr_auto] items-center gap-x-8 gap-y-6 px-6 pt-[21px] pb-6 lg:min-h-[333px] lg:grid-cols-[1fr_auto_1fr] lg:content-between lg:items-start lg:px-16 lg:pt-[38px] lg:pb-9 xl:px-[130px]">
        <p className="whitespace-nowrap text-[25.8px] leading-[1.095] font-extrabold tracking-[-0.03em] text-accent-gradient lg:text-[37.6px]">
          Star Coffee
        </p>
        <a
          href="#top"
          aria-label="Back to top"
          className={`${arrowFrame} hover:border-coffee-400 lg:col-start-3 lg:row-start-1 lg:justify-self-end`}
        >
          <ArrowIcon>
            <path d="M12 20V4m-7 7 7-7 7 7" />
          </ArrowIcon>
        </a>

        <nav
          aria-label="Footer"
          className="col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:pt-1"
        >
          <ul className="grid grid-cols-3 gap-x-4 text-[15px] text-gray-400 lg:gap-x-16 lg:text-xl">
            {links.map(({ name, href }) => (
              <li key={name}>
                <a
                  href={href}
                  className="inline-block rounded-sm py-1.5 hover:text-white focus-visible:outline-2 focus-visible:outline-coffee-300"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="col-span-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-gray-400 lg:col-span-3">
          <li>
            <span className="sr-only">Phone:</span>{" "}
            <a
              href={phone.href}
              className="inline-block rounded-sm py-1 font-medium text-coffee-300 hover:text-coffee-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-300 lg:text-[26px]"
            >
              {phone.text}
            </a>
          </li>
          <li className="flex items-center gap-2 text-[15px] lg:gap-3 lg:text-xl">
            <InstagramIcon className="size-8 lg:size-[46px]" />
            <span className="sr-only">Instagram:</span> <span>{instagram}</span>
          </li>
        </ul>
      </div>
    </footer>
  );
}
