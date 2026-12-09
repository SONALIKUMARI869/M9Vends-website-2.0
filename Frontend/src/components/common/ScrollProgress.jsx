import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollProgress() {
    const barRef = useRef(null);
    const { pathname } = useLocation();

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return undefined;

        let frame = 0;

        const update = () => {
            const max =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress =
                max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

            bar.style.transform = `scaleX(${progress})`;
            bar.style.opacity = progress < 0.002 ? "0" : "1";
        };

        const onScroll = () => {
            window.cancelAnimationFrame(frame);
            frame = window.requestAnimationFrame(update);
        };

        update();

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        // Scene spacers / page height badalne par bhi bar sahi rahe
        const resizeObserver = new ResizeObserver(onScroll);
        resizeObserver.observe(document.documentElement);

        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            resizeObserver.disconnect();
        };
    }, [pathname]);

    return (
        <div
            className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[3px]"
            aria-hidden="true"
        >
            <style>{`
        @keyframes m9ProgressShimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .m9-progress-bar {
          transform-origin: left center;
          transform: scaleX(0);
          opacity: 0;
          transition: transform 140ms linear, opacity 200ms ease;
          background: linear-gradient(90deg, #067676 0%, #69D225 55%, #11EBEF 100%);
          box-shadow: 0 0 10px rgba(105, 210, 37, 0.55), 0 0 18px rgba(17, 235, 239, 0.35);
        }

        .m9-progress-shimmer {
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
          animation: m9ProgressShimmer 1800ms ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .m9-progress-bar { transition: none; }
          .m9-progress-shimmer { animation: none; display: none; }
        }
      `}</style>

            <div ref={barRef} className="m9-progress-bar h-full w-full overflow-hidden">
                <div className="m9-progress-shimmer h-full w-1/2" />
            </div>
        </div>
    );
}