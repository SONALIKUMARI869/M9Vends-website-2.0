import { Link } from "react-router-dom";
import logo from "../../assets/images/M9VENDS_logo_transparent.png";

const companyLinks = [
  { label: "About Us", path: "/about" },
  { label: "Our Team", path: "/team" },
  { label: "Careers", path: "/careers" },
];

const exploreLinks = [
  { label: "Products & Solutions", path: "/products" },
  { label: "Our Projects", path: "/projects" },
];

const supportLinks = [
  { label: "Help & Support", path: "/support" },
  { label: "Contact Us", path: "/contact" },
];

const legalLinks = [
  { label: "Terms", path: "/support#terms" },
  { label: "Privacy", path: "/support#privacy" },
];

const columns = [
  { title: "Company", links: companyLinks },
  { title: "Explore", links: exploreLinks },
  { title: "Support", links: supportLinks },
];

const footerLinkClass =
  "inline-block py-1 text-sm font-medium text-[#E0EAE3] transition-colors duration-200 hover:text-[#A2EE29] focus-visible:text-[#A2EE29] focus-visible:outline-none";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#063D2B] text-[#F8F5E9]">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#067676] via-[#69D225] to-[#11EBEF]" />

      <div className="mx-auto w-full max-w-[1240px] px-4 pb-6 pt-8 sm:px-8 lg:px-10 lg:pt-10">
        {/* Logo */}
        <div className="flex justify-center pb-6 sm:pb-8">
          <Link
            to="/"
            className="inline-block transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A2EE29]"
            aria-label="M9VENDS home"
          >
            <img
              src={logo}
              alt="M9VENDS logo"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Link columns */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-6 lg:col-span-6"
          >
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#A2EE29]">
                  {col.title}
                </h3>
                <ul>
                  {col.links.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} className={footerLinkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* CTA + brand */}
          <div className="flex flex-col justify-between border-t border-[#F8F5E9]/10 pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#A2EE29]">
                Let’s build something meaningful
              </p>

              <h2 className="mt-1.5 text-xl font-bold leading-snug tracking-[-0.03em] text-[#F8F5E9] sm:text-2xl">
                Your Product.{" "}
                <span className="text-[#A2EE29]">Our Engineering.</span>
              </h2>

              <p className="mt-2 text-sm font-medium leading-6 text-[#E0EAE3]">
                Have a product, requirement or idea that needs a customized
                vending solution? Let’s explore what’s possible.
              </p>

              <div className="mt-4">
                <Link
                  to="/contact"
                  className="inline-flex min-h-10 items-center justify-center gap-2 bg-[#A2EE29] px-5 py-2 text-sm font-extrabold text-[#063D2B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F8F5E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A2EE29]"
                >
                  Discuss a Custom Solution
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <p className="mt-5 border-t border-[#F8F5E9]/15 pt-3 text-xs font-medium leading-relaxed text-[#D8DDCE]/85">
              An engineering-led company developing customized vending machines
              and intelligent automated dispensing systems through mechanical
              engineering, electronics and software.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#F8F5E9]/15 bg-black/25">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-2 px-4 py-3 text-xs font-medium text-[#D8DDCE] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>© {new Date().getFullYear()} M9VENDS. All rights reserved.</p>

          <ul className="flex items-center gap-4">
            {legalLinks.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="inline-block py-1 font-semibold transition-colors hover:text-[#A2EE29] focus-visible:text-[#A2EE29] focus-visible:outline-none"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}