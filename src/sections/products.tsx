import type { Product } from "@/catalog";
import { ProductCard } from "./product-card";

export function Products({ products }: { products: Product[] }) {
  return (
    <section
      aria-labelledby="products-heading"
      className="mx-auto max-w-[1512px] px-6 py-16 lg:px-16 xl:px-[130px]"
    >
      <div className="flex flex-col gap-9 lg:flex-row lg:items-center lg:gap-[72px]">
        <h2
          id="products-heading"
          className="shrink-0 text-[53.1px] leading-[1.095] font-extrabold tracking-[-0.03em] lg:min-w-[392px] lg:text-[80px]"
        >
          <span className="block">Our New</span>{" "}
          <span className="block w-fit bg-linear-to-r from-coffee-400 to-coffee-500 bg-clip-text text-transparent">
            Products
          </span>
        </h2>
        <p className="max-w-[258px] text-sm leading-[1.635] tracking-[-0.02em] text-gray-200 lg:max-w-[444px] lg:text-xl">
          Find your favourite: from a short, intense espresso to a soft, milky latte.
        </p>
      </div>

      {/* На 1512 px видно рівно три картки, решта прокручується всередині списку. */}
      <ul
        aria-labelledby="products-heading"
        className="-mx-6 mt-10 flex lg:max-w-[939px] scroll-px-6 [scrollbar-width:thin] gap-9 overflow-x-auto px-6 pb-4 [scrollbar-color:var(--color-coffee-500)_transparent] lg:mx-0 lg:mt-[63px] lg:-ml-1.5 lg:scroll-px-0 lg:gap-[54px] lg:px-0"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}
