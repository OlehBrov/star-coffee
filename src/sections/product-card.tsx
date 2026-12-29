import Image from "next/image";
import { useId } from "react";
import type { Product } from "@/catalog";
import { formatPrice } from "@/format-price";

export function ProductCard({ product }: { product: Product }) {
  const captionId = useId();

  return (
    <li className="flex min-h-[366px] w-[183px] shrink-0 flex-col items-center rounded-[19.2px] px-3.5 pb-3 text-center tracking-[-0.02em] frame-fading focus-within:border-coffee-500 hover:border-coffee-500 lg:min-h-[554px] lg:w-[277px] lg:rounded-[29px] lg:px-5">
      <div className="relative h-[159px] w-full lg:h-[240px]">
        <div className="absolute bottom-0 left-1/2 size-[121px] -translate-x-1/2 rounded-full bg-linear-to-b from-coffee-500 to-coffee-700 lg:size-[186px]" />
        <div className="absolute inset-x-0 top-[11px] h-[140px] lg:h-[215px]">
          <Image
            src={product.imagePath}
            alt={product.imageAlt}
            fill
            sizes="(min-width: 1024px) 277px, 183px"
            className="object-contain"
          />
        </div>
      </div>

      <h3 className="mt-5 text-[21.2px] leading-[1.635] font-medium wrap-anywhere lg:mt-[31px] lg:text-[32px]">
        {product.name}
      </h3>
      <p className="mt-0.5 mb-2 text-sm leading-[1.635] text-gray-200 lg:mt-1 lg:text-xl">
        {product.description}
      </p>

      <div className="mt-auto flex w-full items-baseline justify-between leading-[1.635]">
        <p className="text-[21.2px] font-medium lg:text-[32px]">{formatPrice(product.price)}</p>
        <p className="text-sm leading-[1.635] text-gray-200 lg:text-xl">{product.volumeMl} ml</p>
      </div>

      {/* aria-disabled замість disabled: кнопка лишається у порядку Tab і оголошує свій стан. */}
      <button
        type="button"
        aria-disabled="true"
        aria-describedby={captionId}
        className="mt-2 h-9 w-[123px] shrink-0 cursor-not-allowed rounded-full bg-linear-to-r from-coffee-500 to-coffee-700 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-300 lg:h-[54px] lg:w-[186px] lg:text-[17.3px]"
      >
        Buy Product
      </button>
      <p id={captionId} className="mt-1 text-sm text-gray-200">
        Coming soon
      </p>
    </li>
  );
}
