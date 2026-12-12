import { Link } from "react-router-dom";
import { products } from "../../data/products";

const slugByNumber = Object.fromEntries(
  products.map((item) => [item.number, item.slug])
);

export default function ProjectsPreview() {
  return (
    <section className="flex flex-1 flex-col justify-center bg-[#F8F5E9] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-2 inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#64816B]">
              Designed for Practical Applications
            </span>

            <h2 className="text-3xl font-semibold tracking-[-0.045em] text-[#063D2B] sm:text-4xl lg:text-5xl">
              Our Products
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#53675A] sm:text-base">
              From product-specific vending machines to connected dispensing
              concepts, we explore customized solutions for different product
              requirements.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden items-center gap-3 border-b border-[#64816B] pb-1 text-sm font-semibold text-[#063D2B] transition-colors hover:border-[#063D2B] sm:inline-flex"
          >
            Explore All Products
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* Product Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.number}
              className="group flex flex-col overflow-hidden border border-[#E1E3D8] bg-[#FDFCF7] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(6,61,43,0.08)]"
            >
              {/* Visual Header: product image, with the old placeholder as fallback */}
              <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-[#E9EBDD]">
                {product.image ? (
                  <>
                    <img
                      src={product.image}
                      alt={product.name || product.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Soft shade at the top so the number stays readable on any image */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/35 to-transparent" />

                    <span className="absolute right-3 top-2.5 text-xs font-semibold text-white">
                      {product.number}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-3 border border-[#C8D2C2] transition-all duration-500 group-hover:inset-2 group-hover:border-[#64816B]" />

                    <div className="relative flex flex-col items-center gap-2 px-4 text-center">
                      <span className="text-[10px] font-semibold tracking-[0.24em] text-[#64816B]">
                        M9VENDS
                      </span>

                      <span className="text-[9px] font-semibold tracking-[0.2em] text-[#64816B]">
                        {product.category}
                      </span>
                    </div>

                    <span className="absolute right-4 top-3 text-xs font-semibold text-[#64816B]">
                      {product.number}
                    </span>
                  </>
                )}
              </div>

              {/* Product Information */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div>
                  <span
                    className={`inline-flex border border-transparent px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] ${product.statusStyle}`}
                  >
                    {product.status}
                  </span>

                  <h3 className="mt-3 text-base font-semibold leading-snug text-[#063D2B] sm:text-lg">
                    {product.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#53675A]">
                    {product.description}
                  </p>
                </div>

                <Link
                  to={`/products/${slugByNumber[product.number]}`}
                  aria-label={`Explore ${product.title}`}
                  className="mt-4 inline-flex w-fit items-center gap-2 border-b border-[#64816B] pb-1 pt-2 text-xs font-semibold text-[#063D2B] transition-colors hover:border-[#026BA8] hover:text-[#026BA8]"
                >
                  Explore Product
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Link */}
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-3 border-b border-[#64816B] pb-1 text-sm font-semibold text-[#063D2B] sm:hidden"
        >
          Explore All Products
          <span aria-hidden="true">↗</span>
        </Link>

      </div>
    </section>
  );
}