import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useParams } from "react-router-dom";
import SceneStack from "../components/common/SceneStack";
import { products, getProductBySlug } from "../data/products";

const STAGES = ["Concept", "In Development", "Developed"];
const CONTAINER = "mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-10";

function SectionLabel({ children, light = false }) {
    return (
        <span
            className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] ${light ? "text-[#69D225]" : "text-[#64816B]"
                }`}
        >
            <span className={`h-px w-8 ${light ? "bg-[#69D225]" : "bg-[#64816B]"}`} />
            {children}
        </span>
    );
}

/* Full-screen image popup. Close with the X button, a click outside the image, or Escape. */
function ImageLightbox({ src, alt, onClose }) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const id = requestAnimationFrame(() => setShow(true));
        return () => cancelAnimationFrame(id);
    }, []);

    const handleClose = () => {
        setShow(false);
        setTimeout(onClose, 250);
    };

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") handleClose();
        };

        window.addEventListener("keydown", onKey);

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return createPortal(
        <div
            className={`fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm transition-opacity duration-300 sm:p-8 ${show ? "opacity-100" : "opacity-0"
                }`}
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
        >
            <button
                type="button"
                onClick={handleClose}
                aria-label="Close image"
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F5E9] text-2xl leading-none text-[#063D2B] shadow-md transition hover:bg-white"
            >
                ×
            </button>

            <img
                src={src}
                alt={alt}
                onClick={(e) => e.stopPropagation()}
                className={`max-h-[90svh] max-w-full object-contain shadow-2xl transition-all duration-300 ease-out ${show ? "scale-100 opacity-100" : "scale-95 opacity-0"
                    }`}
            />
        </div>,
        document.body
    );
}

export default function ProductDetail() {
    const { slug } = useParams();
    const product = getProductBySlug(slug);
    const [lightboxSrc, setLightboxSrc] = useState(null);

    if (!product) {
        return (
            <SceneStack>
                <section className="relative flex min-h-[100svh] flex-1 flex-col items-center justify-center overflow-hidden bg-[#063D2B] px-6 py-24 text-center">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#90FBFC]/10" />
                    <div className="pointer-events-none absolute -right-10 -top-14 h-60 w-60 rounded-full border border-[#90FBFC]/10" />
                    <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full border border-[#90FBFC]/10" />

                    <div className="relative mx-auto max-w-xl">
                        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#69D225]">
                            404 · Product not found
                        </p>

                        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#F8F5E9] sm:text-6xl">
                            This product doesn't exist.
                        </h1>

                        <p className="mt-5 text-sm leading-7 text-[#F8F5E9]/75 sm:text-base sm:leading-8">
                            The product you're looking for may have been moved or the link may
                            be incorrect. Browse our full range of vending solutions instead.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                to="/products"
                                className="inline-flex min-h-12 items-center gap-4 bg-[#A2EE29] px-6 py-3 text-sm font-bold text-[#063D2B] transition-colors hover:bg-[#F8F5E9]"
                            >
                                ← Back to Products
                            </Link>
                            <Link
                                to="/contact"
                                className="inline-flex min-h-12 items-center gap-3 border border-[#F8F5E9]/40 px-6 py-3 text-sm font-bold text-[#F8F5E9] transition-colors hover:border-[#F8F5E9] hover:bg-white/10"
                            >
                                Contact us
                                <span aria-hidden="true">↗</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </SceneStack>
        );
    }

    const index = products.findIndex((p) => p.slug === product.slug);
    const prev = products[(index - 1 + products.length) % products.length];
    const next = products[(index + 1) % products.length];
    const others = products.filter((p) => p.slug !== product.slug);

    return (
        <>
            <SceneStack>
                {/* Hero */}
                <section className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[#063D2B] py-16 sm:py-28">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#90FBFC]/10" />
                    <div className="pointer-events-none absolute -right-10 -top-14 h-60 w-60 rounded-full border border-[#90FBFC]/10" />

                    <div className={`relative ${CONTAINER}`}>
                        {/* Breadcrumb */}
                        <nav
                            aria-label="Breadcrumb"
                            className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#F8F5E9]/70"
                        >
                            <Link to="/products" className="transition-colors hover:text-[#69D225]">
                                Products
                            </Link>
                            <span aria-hidden="true">/</span>
                            <span className="text-[#F8F5E9]">Product {product.number}</span>
                        </nav>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <span
                                className={`inline-flex px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] ${product.statusColor}`}
                            >
                                {product.status}
                            </span>
                            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#A8C9A9]">
                                {product.category}
                            </span>
                        </div>

                        <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#F8F5E9] sm:text-5xl lg:text-6xl">
                            {product.name}
                        </h1>

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-[#F8F5E9]/80 sm:text-base sm:leading-8">
                            {product.summary}
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-3">
                            <Link
                                to={`/contact?product=${product.slug}`}
                                className="inline-flex min-h-12 items-center gap-4 bg-[#A2EE29] px-6 py-3 text-sm font-bold text-[#063D2B] transition-colors hover:bg-[#F8F5E9]"
                            >
                                Enquire about this solution
                                <span aria-hidden="true">↗</span>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Overview */}
                <section className="flex flex-1 flex-col justify-center bg-[#F8F5E9] py-14 sm:py-24">
                    <div className={`${CONTAINER} grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14`}>
                        <div>
                            {product.image && (
                                <button
                                    type="button"
                                    onClick={() => setLightboxSrc(product.image)}
                                    aria-label={`View ${product.name} image larger`}
                                    className="group relative mb-8 block w-full cursor-zoom-in overflow-hidden border border-[#D8DDCE] bg-[#E9EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64816B]"
                                >
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        className="aspect-[16/9] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                                    />

                                    <span className="pointer-events-none absolute bottom-3 right-3 bg-[#063D2B]/85 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F8F5E9] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        Click to enlarge
                                    </span>
                                </button>
                            )}

                            <SectionLabel>Overview</SectionLabel>
                            <h2 className="mt-6 text-2xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-4xl">
                                About this solution
                            </h2>
                            <p className="mt-6 text-sm leading-7 text-[#405C4D] sm:text-base sm:leading-8">
                                {product.description}
                            </p>

                            <div className="mt-7 border-l-2 border-[#69D225] pl-4">
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#063D2B]">
                                    Development note
                                </p>
                                <p className="mt-2 text-sm leading-7 text-[#647568]">
                                    {product.note}
                                </p>
                            </div>

                            <div className="mt-8">
                                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#063D2B]">
                                    Designed for
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {product.designedFor.map((item) => (
                                        <span
                                            key={item}
                                            className="border border-[#D8DDCE] bg-white px-3 py-1.5 text-xs font-semibold text-[#063D2B]"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#E9EBDD] p-6 sm:p-8">
                            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#063D2B]">
                                Key Highlights
                            </h3>
                            <ul className="mt-6 space-y-5">
                                {product.highlights.map((highlight, i) => (
                                    <li key={highlight} className="flex gap-4">
                                        <span className="mt-0.5 text-xs font-bold text-[#64816B]">
                                            0{i + 1}
                                        </span>
                                        <span className="text-sm leading-6 text-[#405C4D]">
                                            {highlight}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Development stage */}
                <section className="flex flex-1 flex-col justify-center border-y border-[#D8DDCE] bg-[#E9EBDD] py-14 sm:py-20">
                    <div className={CONTAINER}>
                        <SectionLabel>Development Stage</SectionLabel>

                        <ol className="mt-8 grid gap-3 sm:grid-cols-3">
                            {STAGES.map((stage, i) => {
                                const done = i < product.stageIndex;
                                const current = i === product.stageIndex;

                                return (
                                    <li
                                        key={stage}
                                        className={`border p-5 ${current
                                            ? "border-[#063D2B] bg-[#063D2B] text-[#F8F5E9]"
                                            : done
                                                ? "border-[#64816B]/40 bg-[#F8F5E9] text-[#063D2B]"
                                                : "border-dashed border-[#C8D2C2] bg-transparent text-[#849486]"
                                            }`}
                                    >
                                        <span className="text-xs font-bold tracking-widest">
                                            0{i + 1}
                                        </span>
                                        <p className="mt-4 text-base font-bold">{stage}</p>
                                        <p className="mt-1 text-xs font-semibold uppercase tracking-wider opacity-80">
                                            {current ? "Current stage" : done ? "Completed" : "Upcoming"}
                                        </p>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                </section>

                {/* Prev / Next + other products */}
                <section className="flex flex-1 flex-col justify-center bg-[#F8F5E9] py-14 sm:py-24">
                    <div className={CONTAINER}>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <SectionLabel>Explore More</SectionLabel>
                                <h2 className="mt-6 text-2xl font-semibold tracking-tight text-[#063D2B] sm:text-4xl">
                                    Other product lines
                                </h2>
                            </div>

                            <div className="flex gap-3">
                                <Link
                                    to={`/products/${prev.slug}`}
                                    className="inline-flex min-h-11 items-center border border-[#063D2B] px-4 text-sm font-bold text-[#063D2B] transition-colors hover:bg-[#063D2B] hover:text-[#F8F5E9]"
                                    aria-label={`Previous: ${prev.name}`}
                                >
                                    ← Previous
                                </Link>
                                <Link
                                    to={`/products/${next.slug}`}
                                    className="inline-flex min-h-11 items-center border border-[#063D2B] px-4 text-sm font-bold text-[#063D2B] transition-colors hover:bg-[#063D2B] hover:text-[#F8F5E9]"
                                    aria-label={`Next: ${next.name}`}
                                >
                                    Next →
                                </Link>
                            </div>
                        </div>

                        <div className="mt-8 grid gap-4 sm:grid-cols-3">
                            {others.map((p) => (
                                <Link
                                    key={p.slug}
                                    to={`/products/${p.slug}`}
                                    className="group border border-[#D8DDCE] bg-[#FDFCF7] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#64816B]"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold tracking-widest text-[#64816B]">
                                            {p.number}
                                        </span>
                                        <span
                                            className={`px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] ${p.statusColor}`}
                                        >
                                            {p.status}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 text-base font-bold leading-snug text-[#063D2B]">
                                        {p.name}
                                    </h3>
                                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#64816B] transition-colors group-hover:text-[#063D2B]">
                                        View details <span aria-hidden="true">↗</span>
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="flex flex-1 flex-col justify-center bg-[#063D2B] py-14 sm:py-24">
                    <div className={CONTAINER}>
                        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
                            <div>
                                <SectionLabel light>Let's Talk</SectionLabel>
                                <h2 className="mt-6 max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-[#F8F5E9] sm:text-4xl">
                                    Interested in {product.name}?
                                </h2>
                                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#F8F5E9]/75 sm:text-base sm:leading-8">
                                    Tell us about your product and requirements. We can explore the
                                    engineering possibilities for a customized vending system.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    to={`/contact?product=${product.slug}`}
                                    className="inline-flex min-h-14 items-center justify-center gap-4 bg-[#A2EE29] px-7 py-4 text-sm font-bold text-[#063D2B] transition-colors hover:bg-[#F8F5E9]"
                                >
                                    Discuss Your Requirements
                                    <span aria-hidden="true">↗</span>
                                </Link>
                                <Link
                                    to="/products"
                                    className="inline-flex min-h-14 items-center justify-center border border-[#F8F5E9]/40 px-7 py-4 text-sm font-bold text-[#F8F5E9] transition-colors hover:bg-white/10"
                                >
                                    Back to Products
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </SceneStack>

            {lightboxSrc && (
                <ImageLightbox
                    src={lightboxSrc}
                    alt={product.name}
                    onClose={() => setLightboxSrc(null)}
                />
            )}
        </>
    );
}