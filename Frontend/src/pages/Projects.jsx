import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import SceneStack from "../components/common/SceneStack";

const projects = [
  {
    number: "01",
    name: "Semi-Automated Pani-Puri Vending Cart",
    category: "Freshly Prepared Food",
    status: "Developed",
    statusColor: "bg-[#E5F0E3] text-[#245C35]",

    overview:
      "One of M9VENDS' early engineering projects, this semi-automated vending cart was developed around the pani-puri serving process. It combines product-specific mechanical construction with motors, sensors and electronic controls.",

    problem:
      "A familiar street-food serving process involves several product-specific steps. This project explores how a purpose-built vending mechanism can support parts of that process.",

    objective:
      "Explore how a familiar street-food serving process could be supported through a purpose-built vending mechanism.",

    engineering:
      "The machine brings together mechanical construction, motor-assisted operation, sensors and electronic controls. Its design is centred on the specific requirements of the product and serving process.",

    technology:
      "Product-specific mechanical construction, motors, sensors and electronic controls.",

    development:
      "Developed as an early application-focused machine, combining its mechanical construction with motor-assisted operation and electronic controls.",

    application:
      "Freshly prepared food vending, beginning with the pani-puri application.",

    future:
      "The experience gained from this project provides a foundation for exploring other product-specific automated dispensing systems.",
  },

  {
    number: "02",
    name: "Fully Automated IoT-Connected Vending Machine",
    category: "Connected Vending",
    status: "In Development",
    statusColor: "bg-[#E1F1F2] text-[#075D69]",

    overview:
      "This project represents the next direction in M9VENDS' vending-machine development, bringing automated dispensing, embedded electronics and connected technology into a broader machine architecture.",

    problem:
      "Different vending applications may require dispensing, control and monitoring to work together. This project explores an integrated architecture for those requirements.",

    objective:
      "Explore a more integrated vending system with automated operating sequences and the potential for connected machine management.",

    engineering:
      "The proposed architecture brings together mechanical dispensing mechanisms, embedded control systems, sensors, electronics and IoT connectivity.",

    technology:
      "Proposed integration of mechanical dispensing systems, embedded controls, sensors, electronics and IoT connectivity.",

    development:
      "In development. The architecture explores how automated dispensing and connected technologies may work together. Cloud software and multi-machine management remain longer-term development directions.",

    application:
      "Customized vending applications that may benefit from connected operation and centralized machine management.",

    future:
      "Cloud software and multi-machine monitoring are longer-term development directions, subject to implementation and validation.",
  },

  {
    number: "03",
    name: "Hybrid Snacks & Cold Drinks Vending Machine",
    category: "Food & Beverage",
    status: "Concept",
    statusColor: "bg-[#F3EBDD] text-[#805C25]",

    overview:
      "A hybrid vending-machine concept designed to bring packaged snacks and cold beverages together within one vending system.",

    problem:
      "Packaged snacks and chilled beverages have different storage requirements. A combined vending system needs to account for both product categories.",

    objective:
      "Explore a combined vending arrangement that considers the different storage requirements of packaged snacks and chilled beverages.",

    engineering:
      "The concept considers two separate product zones: ambient storage for packaged snacks and an independently refrigerated compartment for beverages.",

    technology:
      "The concept considers separate ambient snack storage and an independently refrigerated beverage compartment. Final technical specifications remain subject to development.",

    development:
      "At the concept stage. Further engineering development will determine the final structure, configuration and technical requirements.",

    application:
      "Packaged snack and cold beverage vending in locations where both product categories may be offered together.",

    future:
      "Further engineering development will determine the final structure, configuration and technical requirements.",
  },

  {
    number: "04",
    name: "Book Vending Machine",
    category: "Books & Educational Products",
    status: "Prototype / In Development",
    statusColor: "bg-[#E9EBDD] text-[#405C4D]",

    overview:
      "A vending-machine project exploring the automated dispensing of books and educational products through a product-specific machine design.",

    problem:
      "Books vary in dimensions and physical format. A suitable vending arrangement needs to consider storage and dispensing requirements for educational products.",

    objective:
      "Explore how vending technology can be adapted beyond food and beverage applications.",

    engineering:
      "The design direction considers book dimensions, storage arrangements and dispensing mechanisms suited to educational products.",

    technology:
      "Product-specific storage arrangements and dispensing mechanisms designed around the physical characteristics of books and educational products.",

    development:
      "Prototype / In Development. The machine configuration and final operating capabilities will depend on its development stage and further technical validation.",

    application:
      "Potential use in educational institutions, learning spaces and other environments where books and educational products may be made accessible.",

    future:
      "The machine configuration and final operating capabilities will depend on further development and technical validation.",
  },
];

const CONTAINER = "mx-auto w-full max-w-[1240px] px-4 sm:px-8 lg:px-10";

function SectionLabel({ children, light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] ${light ? "text-[#90FBFC]" : "text-[#64816B]"
        }`}
    >
      <span
        className={`h-px w-8 ${light ? "bg-[#90FBFC]" : "bg-[#64816B]"}`}
      />
      {children}
    </span>
  );
}

function getDetails(project) {
  return [
    { title: "Problem / Design Consideration", content: project.problem },
    { title: "Project Objective", content: project.objective },
    { title: "Engineering Approach", content: project.engineering },
    { title: "Technology / Systems", content: project.technology },
    { title: "Development Stage", content: project.development },
    { title: "Application", content: project.application },
    { title: "Future Possibilities", content: project.future },
  ];
}

/* ---------- Compact card (page pe sirf summary) ---------- */
function ProjectCard({ project, onOpen }) {
  return (
    <article
      id={`project-${project.number}`}
      className="group relative flex scroll-mt-28 flex-col border border-[#D8DDCE] bg-[#F8F5E9] p-5 transition-all duration-300 focus-within:border-[#64816B] hover:-translate-y-1 hover:border-[#64816B] sm:p-8"    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-bold tracking-[0.2em] text-[#64816B]">
          PROJECT {project.number}
        </span>

        <span
          className={`px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] ${project.statusColor}`}
        >
          {project.status}
        </span>
      </div>

      <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#64816B]">
        {project.category}
      </p>

      <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#063D2B]">
        <button
          type="button"
          onClick={(event) => onOpen(project, event)}
          aria-haspopup="dialog"
          className="text-left after:absolute after:inset-0 after:cursor-pointer"
        >
          {project.name}
        </button>
      </h3>

      <p className="mt-4 flex-1 text-sm leading-7 text-[#405C4D]">
        {project.overview}
      </p>

      <span
        aria-hidden="true"
        className="mt-6 inline-flex items-center gap-2 self-start border-b border-[#063D2B] pb-1 text-sm font-bold text-[#063D2B] transition-colors group-hover:text-[#067676]"
      >
        View details
        <span>+</span>
      </span>
    </article>
  );
}

/* ---------- Detail modal ---------- */
function ProjectModal({ project, onClose }) {
  const [shown, setShown] = useState(false);
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const closeTimer = useRef(0);
  const closing = useRef(false);

  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    closeTimer.current = window.setTimeout(onClose, 220);
  }, [onClose]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setShown(true));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(closeTimer.current);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [requestClose]);

  const revealClass = `transition-all duration-500 ease-out motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
    }`;

  const delay = (index) => ({
    transitionDelay: shown ? `${100 + index * 50}ms` : "0ms",
  });

  const details = getDetails(project);
  const titleId = `project-modal-title-${project.number}`;

  return createPortal(
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center p-2 backdrop-blur-md transition-opacity duration-300 motion-reduce:transition-none sm:p-4 lg:p-8 ${shown ? "opacity-100" : "opacity-0"
        }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex max-h-[94svh] w-full max-w-4xl flex-col overflow-hidden bg-[#F8F5E9] shadow-2xl transition-all duration-300 ease-out motion-reduce:transition-none ${shown
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-6 scale-[0.98] opacity-0"
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#D8DDCE] px-5 py-4 sm:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold tracking-[0.2em] text-[#64816B]">
              PROJECT {project.number}
            </span>

            <span
              className={`px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] ${project.statusColor}`}
            >
              {project.status}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#063D2B] text-xl leading-none text-[#F8F5E9] shadow-md transition hover:bg-[#0A5A40]"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-10 sm:py-10">
          <p
            className={`text-xs font-bold uppercase tracking-[0.16em] text-[#64816B] ${revealClass}`}
            style={delay(0)}
          >
            {project.category}
          </p>

          <h2
            id={titleId}
            className={`mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-4xl ${revealClass}`}
            style={delay(1)}
          >
            {project.name}
          </h2>

          <p
            className={`mt-5 max-w-3xl text-sm leading-8 text-[#405C4D] sm:text-base ${revealClass}`}
            style={delay(2)}
          >
            {project.overview}
          </p>

          <div className="mt-8 grid gap-x-10 gap-y-7 border-t border-[#D8DDCE] pt-8 md:grid-cols-2">
            {details.map((detail, index) => (
              <div
                key={detail.title}
                className={revealClass}
                style={delay(3 + index)}
              >
                <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#063D2B]">
                  {detail.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#405C4D]">
                  {detail.content}
                </p>
              </div>
            ))}
          </div>

          <div
            className={`mt-8 flex justify-end ${revealClass}`}
            style={delay(3 + details.length)}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 border-b border-[#063D2B] pb-2 text-sm font-bold text-[#063D2B] transition-colors hover:text-[#067676]"
            >
              Discuss a similar project
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Projects() {
  const [activeNumber, setActiveNumber] = useState(null);
  const triggerRef = useRef(null);

  const activeProject =
    projects.find((project) => project.number === activeNumber) ?? null;

  const openProject = useCallback((project, event) => {
    triggerRef.current = event.currentTarget;
    setActiveNumber(project.number);
  }, []);

  const closeProject = useCallback(() => {
    setActiveNumber(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <>
      <SceneStack>
        {/* Projects Hero */}
        <section className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[#063D2B] py-12 sm:py-28">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#90FBFC]/10" />
          <div className="pointer-events-none absolute -right-10 -top-14 h-60 w-60 rounded-full border border-[#90FBFC]/10" />

          <div className={`relative ${CONTAINER}`}>
            <SectionLabel light>Projects & Applications</SectionLabel>

            <h1 className="mt-7 max-w-4xl text-4xl font-semibold leading-[1.12] tracking-[-0.04em] text-[#F8F5E9] sm:text-5xl lg:text-6xl">
              Ideas take shape
              <span className="block text-[#69D225]">
                through engineering.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#F8F5E9]/80 sm:text-base">
              Every project begins with a product, a requirement or a new
              possibility. Explore how M9VENDS approaches customized vending
              systems across different applications and stages of development.
            </p>

            <a
              href="#project-list"
              className="mt-9 inline-flex min-h-12 items-center gap-4 bg-[#F8F5E9] px-6 py-3 text-sm font-bold text-[#063D2B] transition-colors hover:bg-[#E9EBDD]"
            >
              Explore Projects
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        {/* Introduction */}
        <section className="flex flex-1 flex-col justify-center bg-[#F8F5E9] py-10 sm:py-24">
          <div
            className={`grid gap-10 lg:grid-cols-2 lg:gap-20 ${CONTAINER}`}
          >
            <div>
              <SectionLabel>Our Development Journey</SectionLabel>

              <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-4xl">
                From a specific application to a wider engineering vision.
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-8 text-[#405C4D] sm:text-base">
              <p>
                M9VENDS approaches vending-machine development as an
                engineering process. Each application brings its own product
                requirements, mechanical considerations and operating
                conditions.
              </p>

              <p>
                Our projects explore how mechanical systems, electronics,
                embedded controls and connected technologies can work together
                to create customized vending solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Project Showcases */}
        <section
          id="project-list"
          className="flex scroll-mt-24 flex-1 flex-col border-y border-[#D8DDCE] bg-[#E9EBDD] py-10 sm:py-24"
        >
          <div className={CONTAINER}>
            <div className="mb-8 max-w-2xl sm:mb-12">
              <SectionLabel>Our Work</SectionLabel>

              <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-4xl">
                Engineering different possibilities.
              </h2>

              <p className="mt-5 text-sm leading-8 text-[#405C4D]">
                Each project represents a different application and
                development direction. Their statuses reflect the distinctions
                between developed work, ongoing development and concepts being
                explored. Select a project to view its full details.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              {projects.map((project) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  onOpen={openProject}
                />
              ))}
            </div>

            <p className="pt-6 text-xs leading-6 text-[#64816B]">
              Project testing details and measurable outcomes are included only
              when verified information is available.
            </p>
          </div>
        </section>

        {/* Engineering Approach */}
        <section className="flex flex-1 flex-col justify-center bg-[#063D2B] py-10 sm:py-24">
          <div
            className={`grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20 ${CONTAINER}`}
          >
            <div>
              <SectionLabel light>Our Engineering Perspective</SectionLabel>

              <h2 className="mt-7 text-3xl font-semibold leading-tight tracking-tight text-[#F8F5E9] sm:text-4xl">
                Understand the product. Engineer the solution.
              </h2>
            </div>

            <div>
              <p className="text-sm leading-8 text-[#F8F5E9]/80 sm:text-base">
                Our development approach starts by understanding what a
                particular product needs. From its dimensions and storage
                conditions to its dispensing mechanism and operating
                environment, every consideration helps shape the engineering
                direction.
              </p>

              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#69D225] pb-2 text-sm font-bold text-[#69D225] transition-colors hover:text-[#90FBFC]"
              >
                Explore Products & Solutions
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="flex flex-1 flex-col justify-center bg-[#F8F5E9] py-10 sm:py-24">
          <div className={CONTAINER}>
            <div className="border border-[#D8DDCE] p-6 sm:p-12 lg:p-16">
              <SectionLabel>Have an Idea?</SectionLabel>

              <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-[#063D2B] sm:text-4xl">
                Your next idea could become our next engineering project.
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-[#405C4D]">
                Tell us what you want to dispense, the challenges you're
                addressing and the kind of vending experience you're
                imagining. Let's explore the possibilities together.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex min-h-12 items-center gap-4 bg-[#063D2B] px-6 py-3 text-sm font-bold text-[#F8F5E9] transition-colors hover:bg-[#0B4934]"
              >
                Discuss a Custom Solution
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </SceneStack>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={closeProject} />
      )}
    </>
  );
}