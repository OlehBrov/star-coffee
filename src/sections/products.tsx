import { getProducts } from "@/catalog";
import { SectionHeading } from "@/ui/section-heading";
import { FromCatalog } from "./from-catalog";
import { ProductCard } from "./product-card";
import { ProductsCarousel } from "./products-carousel";

export function Products() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="mx-auto max-w-[1512px] px-6 py-16 lg:px-16 xl:px-[130px]"
    >
      <div className="flex flex-col gap-9 lg:flex-row lg:items-center lg:gap-[72px]">
        <SectionHeading
          id="products-heading"
          firstLine="Our New"
          accentLine="Products"
          className="shrink-0 text-[53.1px] lg:min-w-[392px]"
        />
        <p className="max-w-[258px] text-sm leading-[1.635] tracking-[-0.02em] text-gray-200 lg:max-w-[444px] lg:text-xl">
          Find your favourite: from a short, intense espresso to a soft, milky latte.
        </p>
      </div>

      <FromCatalog
        load={getProducts}
        loadingMessage="Loading products…"
        loadingClassName="min-h-[409px] lg:min-h-[586px]"
        emptyMessage="There are no products yet. Please check back soon."
        errorMessage="We couldn't load our products. Please try again later."
      >
        {(products) => (
          <ProductsCarousel>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsCarousel>
        )}
      </FromCatalog>
    </section>
  );
}
