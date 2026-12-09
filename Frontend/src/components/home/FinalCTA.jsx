
import { Link } from "react-router-dom";

export default function FinalCTA() {
  return (
    <section className="flex flex-1 flex-col justify-center bg-[#063D2B] px-6 py-8 sm:px-8 sm:py-12 lg:px-10">
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="relative grid overflow-hidden border border-[#A8C9A9]/20 bg-[#063D2B] lg:grid-cols-[1.1fr_0.9fr]">
          {/* Decorative Visual */}
          <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-[#0B4934] p-8 sm:min-h-[280px] lg:min-h-[340px]">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full border border-[#A8C9A9]/25" />
            <div className="absolute -left-10 -top-14 h-52 w-52 rounded-full border border-[#A8C9A9]/30" />
            <div className="absolute -bottom-36 -right-10 h-80 w-80 rounded-full border border-[#A8C9A9]/25" />

            <div className="relative flex h-40 w-40 items-center justify-center border border-[#A8C9A9]/50 sm:h-52 sm:w-52">
              <div className="flex h-32 w-32 flex-col items-center justify-center border border-[#A8C9A9]/40 sm:h-40 sm:w-40">
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A8C9A9]">
                  M9VENDS
                </span>

                <span className="mt-3 text-center text-xl font-medium leading-tight tracking-tight text-[#F8F5E9] sm:text-2xl">
                  Built
                  <span className="block text-[#A8C9A9]">Around You.</span>
                </span>

                <span className="mt-3 h-px w-8 bg-[#A8C9A9]" />
              </div>
            </div>
          </div>

          {/* CTA Content */}
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12 lg:px-12">
            <span className="mb-3 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A8C9A9]">
              <span className="h-px w-8 bg-[#A8C9A9]" />
              Let's Build Something
            </span>

            <h2 className="max-w-xl text-2xl font-semibold leading-tight tracking-[-0.045em] text-[#F8F5E9] sm:text-3xl lg:text-4xl">
              Your Product. Your Requirements. Our Engineering.
            </h2>

            <p className="mt-3 max-w-lg text-xs leading-6 text-[#F8F5E9]/75 sm:text-sm">
              Have a product or business idea that needs a customized
              vending solution? Connect with M9VENDS to discuss your
              requirements and explore the possibilities.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-3 bg-[#F8F5E9] px-6 py-2.5 text-xs font-semibold text-[#063D2B] transition-colors duration-300 hover:bg-[#D8DDCE] sm:text-sm"
              >
                Discuss a Custom Solution
                <span aria-hidden="true">↗</span>
              </Link>

              <Link
                to="/products"
                className="inline-flex min-h-[46px] items-center justify-center gap-3 border border-[#F8F5E9]/40 px-6 py-2.5 text-xs font-semibold text-[#F8F5E9] transition-colors duration-300 hover:border-[#A8C9A9] hover:bg-[#F8F5E9]/5 sm:text-sm"
              >
                Explore Products
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
