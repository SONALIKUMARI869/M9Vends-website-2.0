import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/images/M9VENDS_logo_transparent.png";

const navigationLinks = [
  { label: "Home", path: "/", end: true },
  { label: "About", path: "/about" },
  { label: "Products", path: "/products" },
  { label: "Projects", path: "/projects" },
  { label: "Team", path: "/team" },
  { label: "Careers", path: "/careers" },
  { label: "Support", path: "/support" },
  { label: "Contact", path: "/contact" },
];

// In routes ka pehla scene dark green hai, isliye navbar strip bhi green honi chahiye
const DARK_HERO_PATHS = ["/team", "/products", "/support", "/helpdesk", "/projects", "/contact", "/careers", "/about"];

export default function Navbar({ overlay = false }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [prevPath, setPrevPath] = useState(location.pathname);
  const [atTop, setAtTop] = useState(true);

  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);

  const darkHero =
    !overlay &&
    DARK_HERO_PATHS.some(
      (p) => location.pathname === p || location.pathname.startsWith(`${p}/`)
    );

  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    if (open) {
      setOpen(false);
    }
  }

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!darkHero) return undefined;

    const onScroll = () =>
      setAtTop(window.scrollY < window.innerHeight * 0.4);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [darkHero, location.pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const trigger = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          "a[href], button:not([disabled])"
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [open]);

  const quoteClass = overlay
    ? "inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#063D2B] px-4 text-xs font-extrabold text-[#F8F5E9] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B4934] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69D225] focus-visible:ring-offset-2 sm:min-h-[46px] sm:gap-3 sm:px-5 sm:text-sm"
    : "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#A2EE29] px-3.5 text-xs font-extrabold text-[#063D2B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F8F5E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A2EE29] focus-visible:ring-offset-2 sm:min-h-[42px] sm:gap-2.5 sm:px-5 sm:text-sm";

  return (
    <>
      {/* Main Navbar */}
      {overlay ? (
        <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
          <nav
            className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-10"
            aria-label="Main navigation"
          >
            {/* Hamburger Button — toggles overlay in place without changing route */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A2EE29]"
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <svg
                className="h-7 w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>

            {/* Discuss Button */}
            <Link to="/contact" className="shrink-0">
              <span className={quoteClass}>
                <span className="sm:hidden">Custom Solution</span>
                <span className="hidden sm:inline">Discuss a Custom Solution</span>
                <span aria-hidden="true">↗</span>
              </span>
            </Link>
          </nav>
        </header>
      ) : (
        <header
          className={`sticky top-0 z-50 w-full px-3 pb-3 pt-3 transition-colors duration-300 sm:px-6 sm:pb-4 sm:pt-4 lg:px-10 ${darkHero && atTop ? "bg-[#063D2B]" : "bg-transparent"
            }`}
        >
          <nav
            className="relative mx-auto flex min-h-[60px] max-w-[1380px] items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#063D2B] bg-gradient-to-r from-white/[0.10] via-white/[0.03] to-white/[0.08] px-4 shadow-[0_10px_32px_rgba(0,0,0,0.28)] sm:min-h-[64px] sm:px-6"
            aria-label="Main navigation"
          >
            {/* Hamburger Button — left */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#F8F5E9] transition-colors hover:bg-white/10 hover:text-[#A2EE29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A2EE29]"
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>

            {/* Centered Blue-and-Green Leaf Emblem */}
            <Link
              to="/"
              className="shrink-0 transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A2EE29] sm:absolute sm:left-1/2 sm:-translate-x-1/2"
              aria-label="M9VENDS home"
            >
              <img
                src={logo}
                alt="M9VENDS logo"
                className="h-9 w-auto object-contain drop-shadow-[0_0_10px_rgba(17,235,239,0.28)] sm:h-10"
              />
            </Link>

            {/* Lime Green CTA Button — right */}
            <Link to="/contact" className="shrink-0">
              <span className={quoteClass}>
                <span className="sm:hidden">Custom Solution</span>
                <span className="hidden sm:inline">
                  Discuss a Custom Solution
                </span>
                <span aria-hidden="true">↗</span>
              </span>
            </Link>
          </nav>
        </header>
      )}

      {/* Half-Page Frosted Drawer Menu over Full-Viewport Blurred Backdrop */}
      {open &&
        createPortal(
          <div
            className="m9-modal-backdrop fixed inset-0 z-[120] flex h-[100dvh] w-full bg-[#063D2B]/30 backdrop-blur-[12px]"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation menu"
            onClick={closeMenu}
          >
            <style>{`
              @keyframes menuPanelSlideIn {
                0% {
                  opacity: 0;
                  transform: translateX(-32px);
                }
                100% {
                  opacity: 1;
                  transform: translateX(0);
                }
              }

              @keyframes menuItemReveal {
                0% {
                  opacity: 0;
                  transform: translateY(22px);
                  filter: blur(4px);
                }
                100% {
                  opacity: 1;
                  transform: translateY(0);
                  filter: blur(0);
                }
              }

              .menu-panel-enter {
                animation: menuPanelSlideIn 340ms cubic-bezier(0.16, 1, 0.3, 1) both;
              }

              .menu-reveal {
                animation: menuItemReveal 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
              }

              @media (prefers-reduced-motion: reduce) {
                .menu-panel-enter,
                .menu-reveal {
                  animation: none !important;
                  opacity: 1 !important;
                  transform: none !important;
                  filter: none !important;
                }
              }
            `}</style>

            {/* Half-Width Left Navigation Panel (~50vw on desktop) */}
            <aside
              ref={dialogRef}
              onClick={(e) => e.stopPropagation()}
              className="luxury-menu menu-panel-enter relative flex h-full w-full flex-col items-center justify-center overflow-y-auto border-r border-white/15 bg-gradient-to-br from-[#183B32]/85 via-[#063D2B]/80 to-[#152B43]/85 px-6 py-20 shadow-[16px_0_50px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:w-1/2 sm:max-w-[50vw]"
            >
              {/* Subtle Ambient Tint */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(105,210,37,0.12),transparent_48%),radial-gradient(ellipse_at_85%_85%,rgba(17,235,239,0.08),transparent_48%)]" />

              {/* Top-Left × CLOSE Button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                className="absolute left-5 top-5 z-20 inline-flex cursor-pointer items-center gap-2.5 text-[#F8F5E9]/90 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A2EE29] sm:left-10 sm:top-10 sm:gap-3"
                aria-label="Close navigation menu"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/55 transition-all duration-300 hover:border-white hover:bg-white/10 sm:h-11 sm:w-11">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </span>

                <span className="text-[10px] font-semibold tracking-[0.18em] sm:text-xs">
                  CLOSE
                </span>
              </button>

              {/* Centered Vertical Navigation Links */}
              <nav
                aria-label="Site navigation links"
                className="relative z-10 flex w-full flex-col items-center justify-center gap-4 px-4 py-4 sm:gap-5"
              >
                {navigationLinks.map((item, index) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.end}
                    onClick={closeMenu}
                    style={{
                      animationDelay: `${index * 75}ms`,
                    }}
                    className={({ isActive }) =>
                      `menu-reveal border-b-2 px-1 py-1 text-center text-sm uppercase tracking-[0.18em] transition-all duration-300 hover:scale-105 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A2EE29] sm:text-base md:text-lg ${isActive
                        ? "border-[#A2EE29] font-bold text-white"
                        : "border-transparent font-semibold text-white/75"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </aside>
          </div>,
          document.body
        )}
    </>
  );
}