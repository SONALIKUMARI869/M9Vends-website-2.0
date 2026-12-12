import { Link } from "react-router-dom";
import SceneStack from "../components/common/SceneStack";
import { products } from "../data/products";
import brandFilm from "../assets/videos/products-demo.mp4";

const disciplines = [
  {
    number: "01",
    title: "Mechanical Engineering",
    description:
      "Machine structures, mechanical layouts and dispensing mechanisms designed around the product.",
  },
  {
    number: "02",
    title: "Electronics & Controls",
    description:
      "Electrical components, motors and control circuits that support machine operation.",
  },
  {
    number: "03",
    title: "Embedded Systems",
    description:
      "Microcontroller-based control, sensors and programmed operating sequences.",
  },
  {
    number: "04",
    title: "IoT Connectivity",
    description:
      "Connected-machine capabilities being explored as part of the evolving product architecture.",
  },
  {
    number: "05",
    title: "Connected Software",
    description:
      "A longer-term direction towards software-supported monitoring and multi-machine management.",
  },
];

function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#64816B]">
      <span className="h-px w-8 bg-[#64816B]" />
      {children}
    </span>
  );
}

function ProductCard({ product }) {
  return (
    <article
      id={`product-${product.number}`}
      className="scroll-mt-28 border border-[#D8DDCE] bg-[#F8F5E9] p-6 sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs font-bold tracking-[0.2em] text-[#64816B]">
          PRODUCT {product.number}
        </span>

        <span
          className={`inline-flex items-center px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] ${product.statusColor}`}
        >
          {product.status}
        </span>
      </div>

      {product.image && (
        <div className="mt-6 overflow-hidden border border-[#D8DDCE] bg-[#E9EBDD]">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_auto] lg:items-end lg:gap-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#64816B]">
            {product.category}
          </p>

          <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-3xl">
            {product.name}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#405C4D] sm:text-base">
            {product.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-3 bg-[#063D2B] px-5 py-3 text-sm font-bold text-[#F8F5E9] transition-colors hover:bg-[#0B4934]"
          >
            View full details
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 border-b border-[#063D2B] pb-1 text-sm font-bold text-[#063D2B] transition-colors hover:text-[#067676]"
          >
            Enquire
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  return (
    <SceneStack>
      {/* Page Hero */}
      <section className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[#063D2B] py-24 sm:py-32">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#90FBFC]/10" />
        <div className="pointer-events-none absolute -right-10 -top-14 h-60 w-60 rounded-full border border-[#90FBFC]/10" />

        <div className="relative mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-10">
          <SectionLabel>Products & Solutions</SectionLabel>

          <h1 className="mt-7 max-w-4xl text-4xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#F8F5E9] sm:text-5xl lg:text-6xl">
            Vending solutions,
            <span className="block text-[#69D225]">
              engineered around your product.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-8 text-[#F8F5E9]/80 sm:text-base">
            From freshly prepared food to packaged products and educational
            essentials, M9VENDS explores customized vending systems built
            around the way each product needs to be stored, handled and
            dispensed.
          </p>

          <a
            href="#our-products"
            className="mt-9 inline-flex min-h-12 items-center gap-4 bg-[#F8F5E9] px-6 py-3 text-sm font-bold text-[#063D2B] transition-colors hover:bg-[#E9EBDD]"
          >
            Explore Our Products
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="flex flex-1 flex-col justify-center bg-[#F8F5E9] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <div>
            <SectionLabel>Our Approach</SectionLabel>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-4xl">
              Not every product needs the same machine.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#405C4D] sm:text-base">
            <p>
              Every product comes with its own requirements. Its dimensions,
              packaging, storage conditions and dispensing process all
              influence how a vending machine should be designed.
            </p>
            <p>
              That's why our approach begins with understanding the product.
              We bring mechanical design, electronics, embedded systems and
              connected software together to explore solutions that fit
              specific applications.
            </p>
          </div>
        </div>
      </section>

      {/* Product Navigation */}
      <section
        id="our-products"
        className="flex flex-1 flex-col justify-center scroll-mt-24 border-y border-[#D8DDCE] bg-[#E9EBDD] py-14"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-10">
          <SectionLabel>Explore the Range</SectionLabel>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product.number}
                to={`/products/${product.slug}`}
                className="group border border-[#D8DDCE] bg-[#F8F5E9] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#64816B]"
              >
                <span className="text-xs font-bold tracking-widest text-[#64816B]">
                  {product.number}
                </span>

                <h3 className="mt-5 text-base font-bold leading-snug text-[#063D2B]">
                  {product.name}
                </h3>

                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#64816B] transition-colors group-hover:text-[#063D2B]">
                  View details <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="flex flex-1 flex-col bg-[#F8F5E9] py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] space-y-8 px-6 sm:px-8 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <SectionLabel>Our Product Lines</SectionLabel>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-4xl">
              Different applications. One engineering mindset.
            </h2>
          </div>

          {products.map((product) => (
            <ProductCard key={product.number} product={product} />
          ))}
        </div>
      </section>

      {/* Engineering Disciplines */}
      <section className="flex flex-1 flex-col justify-center bg-[#063D2B] py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-10">
          <SectionLabel>Behind the Machines</SectionLabel>

          <div className="mt-7 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#F8F5E9] sm:text-4xl">
                Engineering disciplines working together.
              </h2>
              <p className="mt-6 text-sm leading-8 text-[#F8F5E9]/75">
                A vending system is more than its outer structure. Its
                functionality comes from the integration of multiple
                engineering disciplines, each contributing to the machine's
                design and development.
              </p>
            </div>

            <div className="divide-y divide-[#F8F5E9]/15">
              {disciplines.map((discipline) => (
                <div
                  key={discipline.number}
                  className="grid gap-3 py-6 sm:grid-cols-[55px_1fr] sm:gap-5"
                >
                  <span className="text-xs font-bold tracking-widest text-[#69D225]">
                    {discipline.number}
                  </span>

                  <div>
                    <h3 className="text-lg font-bold text-[#F8F5E9]">
                      {discipline.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[#F8F5E9]/70">
                      {discipline.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customization */}
      <section className="flex flex-1 flex-col justify-center bg-[#F8F5E9] py-20 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-10">
          <div className="grid gap-10 border border-[#D8DDCE] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:p-14">
            <div>
              <SectionLabel>Beyond Standard Vending</SectionLabel>
              <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-4xl">
                Have a product that needs a different kind of vending
                solution?
              </h2>
              <p className="mt-6 max-w-2xl text-sm leading-8 text-[#405C4D]">
                Tell us about your product, its requirements and the
                experience you want to create. We can explore the engineering
                possibilities for a customized vending system around your
                application.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex min-h-14 items-center justify-center gap-4 bg-[#063D2B] px-7 py-4 text-sm font-bold text-[#F8F5E9] transition-colors hover:bg-[#0B4934]"
            >
              Discuss Your Requirements
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Closing Video Scene */}
      <section className="relative flex min-h-screen flex-1 flex-col items-center justify-center overflow-hidden bg-[#063D2B]">
        {/* Video frame: 16:9 box that covers the section, so the button tracks the logo on every screen */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: "max(100vw, 177.78vh)", aspectRatio: "16 / 9" }}
          aria-hidden="true"
        >
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={brandFilm} type="video/mp4" />
          </video>
        </div>

        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#063D2B]/70 via-transparent to-black/20" />

        {/* Button placed over the logo. It sits in the same 16:9 frame as the video,
            so it stays on the logo at every screen size. Move it with left / top. */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 [@media(min-aspect-ratio:16/10)]:block"
          style={{ width: "max(100vw, 177.78vh)", aspectRatio: "16 / 9" }}
        >
          <Link
            to="/contact"
            className="group pointer-events-auto absolute inline-flex min-h-[88px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 whitespace-nowrap border border-[#F8F5E9]/40 bg-[#063D2B] px-6 py-3 text-xs font-semibold text-[#F8F5E9] shadow-lg transition-colors duration-500 hover:bg-[#F8F5E9] hover:text-[#063D2B]"
            style={{ left: "90.5%", top: "83%" }}
          >
            <span>Discuss Your Requirements</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            >
              ↗
            </span>
          </Link>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 text-center sm:px-8 lg:px-10">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-white sm:text-xs">
            M9VENDS · Custom Vending & Automation
          </p>

          <h2
            className="mx-auto max-w-5xl text-[clamp(28px,4.8vw,60px)] font-medium leading-[1.15] tracking-[-0.035em] text-white"
            style={{ textShadow: "0px 3px 8px rgba(0,0,0,0.45)" }}
          >
            Engineering the Future of Automated Vending
          </h2>

          <div className="[@media(min-aspect-ratio:16/10)]:hidden">
            <Link
              to="/contact"
              className="group mt-8 inline-flex min-h-12 items-center gap-4 border border-[#F8F5E9] bg-[#F8F5E9] px-7 py-3 text-sm font-semibold text-[#063D2B] shadow-xl transition-all duration-500 hover:-translate-y-1 hover:bg-[#063D2B] hover:text-[#F8F5E9]"
            >
              <span>Discuss Your Requirements</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>
    </SceneStack>
  );
}