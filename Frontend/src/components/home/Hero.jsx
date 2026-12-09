
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import brandFilm from "../../assets/videos/new.mp4";
import logo from "../../assets/images/M9VENDS_logo_transparent.png";

const headlines = [
  "Engineering the Future of Automated Vending",
  "Redefining Smart Vending Through Intelligent Automation",
];

export default function Hero() {
  const [activeHeadline, setActiveHeadline] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHeadline(
        (previous) => (previous + 1) % headlines.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-[#F8F5E9]">

      <style>{`
        @keyframes headlineReveal {
          from {
            opacity: 0;
            transform: translateY(15px);
            filter: blur(4px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        .hero-headline {
          animation: headlineReveal 850ms ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-headline {
            animation: none;
          }
        }
      `}</style>

      {/* Full Screen Hero */}
      <div className="relative min-h-screen w-full overflow-hidden bg-[#063D2B]">

        {/* Background Video */}
        <video
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="M9VENDS brand film"
        >
          <source src={brandFilm} type="video/mp4" />
          Your browser does not support embedded videos.
        </video>

        {/* Video Overlay */}
        <div className="absolute inset-0 bg-black/10" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#063D2B]/50 via-transparent to-black/20" />

        {/* Logo - Top Center */}
        <div className="absolute left-1/2 top-[17px] z-20 -translate-x-1/2 sm:top-[14px] lg:top-5">
          <img
            src={logo}
            alt="M9VENDS logo"
            className="h-9 w-auto object-contain sm:h-12"
          />
        </div>

        {/* Center Content */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center">

          {/* Tagline */}
          <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.28em] text-white sm:mb-6 sm:text-xs">
            M9VENDS · CUSTOM VENDING & AUTOMATION
          </p>

          {/* Straight Modern Headline */}
          <div
            key={activeHeadline}
            className="hero-headline w-full max-w-6xl"
          >
            <h1
              className="
                mx-auto
                max-w-6xl
                text-[clamp(30px,4.8vw,64px)]
                font-medium
                leading-[1.15]
                tracking-[-0.035em]
                text-white
                text-center
              "
              style={{
                fontFamily: "var(--font-heading)",
                textShadow: "0px 3px 8px rgba(0,0,0,0.45)",
              }}
            >
              {headlines[activeHeadline]}
            </h1>
          </div>

          {/* Explore Products Button */}
          <Link
            to="/products"
            className="
              group
              mt-8
              inline-flex
              min-h-12
              items-center
              gap-4
              border
              border-[#F8F5E9]
              bg-[#F8F5E9]
              px-7
              py-3
              text-sm
              font-semibold
              text-[#063D2B]
              shadow-xl
              transition-all
              duration-500
              hover:-translate-y-1
              hover:bg-[#063D2B]
              hover:text-[#F8F5E9]
            "
          >
            <span>Explore Products</span>

            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            >
              ↗
            </span>
          </Link>

        </div>
      </div>
    </section>
  );
}
