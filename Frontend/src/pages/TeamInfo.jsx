import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import founder from "../assets/images/Lavish_photo.jpeg";
import durgeshPhoto from "../assets/images/durgeshnew.jpeg";
import rishiPhoto from "../assets/images/rishi_photo.jpeg";
import sonaliPhoto from "../assets/images/sonali.jpg";
import snehaPhoto from "../assets/images/sneha.png";
import soumyadiptPhoto from "../assets/images/Soumyadipt.png";
import shreyanshuPhoto from "../assets/images/Shreyanshu.png";

import SceneStack from "../components/common/SceneStack";

const leadership = [
  {
    name: "Lavish Goyal",
    role: "Founder & CEO",
    group: "Leadership",
    department: "Founder & CEO",
    description:
      "Focused on taking automated concepts from the drawing board to commercial reality, Lavish works at the intersection of systems architecture, lean operations, and cross-functional execution. His work involves designing end-to-end workflows, coordinating supply chains, and driving the hands-on execution required to build a viable business.",
    focus: [
      "Systems architecture",
      "Lean operations",
      "Supply chain coordination",
      "Cross-functional execution",
      "Business development",
    ],
    image: founder,
  },
  {
    name: "Durgesh Varule",
    role: "Director of Mechanical Team",
    group: "Leadership",
    department: "Design & Development · Mechanical Team",
    description:
      "Durgesh Varule is the Design & Development Lead at M9Vends. He works at the intersection of mechanical design, product engineering, and technology integration, helping transform concepts into functional products. His work includes product design, mechanical systems, prototyping, and coordinating cross-functional development activities.",
    focus: [
      "Mechanical design",
      "Product engineering",
      "Prototyping",
      "Technology integration",
      "Smart vending solutions",
    ],
    image: durgeshPhoto,
  },
  {
    name: "Rishi Mishra",
    role: "Director of Operation & Software Team",
    group: "Leadership",
    department: "Operations & Software Team",
    description:
      "Works across operational planning and software development, helping connect the company's technical work with its wider objectives.",
    focus: [
      "Operational planning",
      "Software development",
      "Cross-team coordination",
    ],
    image: rishiPhoto,
  },
];

const teamMembers = [
  {
    name: "Aanchal Naiwatia",
    role: "HR & Management",
    group: "Team",
    department: "HR and Management",
    description:
      "Supports people coordination, management activities, and the collaborative work that keeps the team moving forward.",
    focus: [
      "People coordination",
      "Management activities",
      "Team collaboration",
    ],
  },
  {
    name: "Sonali Kumari",
    role: "Software Team Intern",
    group: "Team",
    department: "Software",
    description:
      "A Computer Science and Engineering graduate, Sonali brings experience from her previous Software Engineer Internship at Aspen Enggicon Pvt. Ltd. Her work and interests span web development, machine learning, and practical application development. She has contributed to website pages, feature enhancements, performance, SEO, and user experience across web and Android projects. She values thoughtful problem-solving, teamwork, and reliable execution.",
    focus: [
      "Web development",
      "Machine learning",
      "Feature development",
      "Performance and user experience",
      "Technical SEO",
    ],
    image: sonaliPhoto,
    skills: [
      "Python",
      "SQL",
      "C",
      "HTML5",
      "CSS3",
      "JavaScript",
      "jQuery",
      "React",
      "MongoDB",
      "SQLite",
      "REST APIs",
      "Google APIs",
      "Git",
      "VS Code",
      "Technical SEO",
    ],
  },
  {
    name: "Sneha Singh",
    role: "Software Team Intern",
    group: "Team",
    department: "Software",
    description:
      "Sneha Singh is a postgraduate Computer Science student at SCSIT, Devi Ahilya Vishwavidyalaya, Indore. At M9Vends, she contributes to the website redesign through frontend development, collaboration with the backend developer, and frontend-backend integration. She enjoys full-stack development, adapting to new technologies, and solving problems creatively while keeping the user experience in mind.",
    focus: [
      "Frontend development",
      "Frontend-backend integration",
      "Full-stack development",
      "User experience",
      "Collaborative problem-solving",
    ],
    image: snehaPhoto,
    skills: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "Python",
      "Git",
      "GitHub",
    ],
  },
  {
    name: "Soumyadipt Sharma",
    role: "R&D Intern",
    group: "Team",
    department: "Research & Development",
    description:
      "Soumyadipt Sharma is a first-year Mechanical Engineering student at SGSITS, Indore, with a strong interest in aerospace and unmanned aerial systems. As an R&D Intern, he is learning how ideas move from concept to prototype. He enjoys breaking down technical problems, testing practical solutions, and taking a curious, hands-on approach to research and development.",
    focus: [
      "Research & development",
      "Aerospace",
      "Unmanned aerial systems",
      "Concept-to-prototype development",
      "Practical problem-solving",
    ],
    image: soumyadiptPhoto,
  },
  {
    name: "Shreyanshu Sahu",
    role: "Design & Mechanics Team Intern",
    group: "Team",
    department: "Design & Mechanics",
    description:
      "Shreyanshu Sahu is a first-year Civil Engineering student at SGSITS, Indore. As part of the Design & Mechanics team at M9Vends, he contributes to the design and mechanical aspects of the vending machine project. His work involves exploring design concepts, understanding mechanical arrangements, and developing practical design solutions.",
    focus: [
      "Design concepts",
      "Mechanical arrangements",
      "Vending machine design",
      "Practical design solutions",
    ],
    image: shreyanshuPhoto,
  },
];

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const CONTAINER = "mx-auto w-full max-w-[1240px] px-4 sm:px-8 lg:px-10";

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mb-6 max-w-2xl sm:mb-10">
      <p
        className={`mb-2 text-xs font-bold uppercase tracking-[0.22em] sm:mb-3 ${
          light ? "text-[#A2EE29]" : "text-[#64816B]"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`text-2xl font-semibold tracking-tight sm:text-4xl ${
          light ? "text-[#F8F5E9]" : "text-[#063D2B]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3 text-sm leading-6 sm:mt-4 sm:text-base sm:leading-7 ${
            light ? "text-[#D8DDCE]" : "text-[#647568]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* Card: photo, name and role. Remaining information appears in the modal. */
function MemberCard({ member, dark = false, onSelect }) {
  return (
    <article
      className={`rounded-2xl border p-3 transition duration-300 hover:-translate-y-1 sm:p-4 ${
        dark
          ? "border-white/10 bg-white/[0.06] hover:bg-white/[0.09]"
          : "border-[#063D2B]/10 bg-white hover:border-[#64816B]/40"
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(member)}
        aria-label={`View ${member.name}`}
        className="mb-4 flex h-48 w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl bg-[#E9EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64816B] sm:h-52"
      >
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="h-full w-full object-contain object-center"
            loading="lazy"
          />
        ) : (
          <span className="text-3xl font-semibold tracking-wide text-[#64816B]">
            {initials(member.name)}
          </span>
        )}
      </button>

      <div className="space-y-1">
        <h3
          className={`text-lg font-semibold ${
            dark ? "text-[#F8F5E9]" : "text-[#063D2B]"
          }`}
        >
          {member.name}
        </h3>

        <p className="text-sm font-semibold text-[#64816B]">{member.role}</p>

        <button
          type="button"
          onClick={() => onSelect(member)}
          className="pt-2 text-xs font-semibold uppercase tracking-wider text-[#063D2B] transition hover:text-[#64816B]"
        >
          View profile →
        </button>
      </div>
    </article>
  );
}

/* Types text from first to last character.
   Full text space is reserved up front (invisible part) so the layout never jumps. */
function Typewriter({ text = "", delay = 0, speed = 20 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let interval;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, delay, speed]);

  return (
    <>
      <span>{text.slice(0, count)}</span>
      <span className="invisible">{text.slice(count)}</span>
    </>
  );
}

/* Modal rendered through a portal outside SceneStack. */
function MemberModal({ member, onClose }) {
  const [show, setShow] = useState(false);
  const [typingDone, setTypingDone] = useState(false);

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

  /* ---------- Typing timeline (one after another) ---------- */
  const SPEED = 16; // ms per character (lower = faster)
  const START = 350; // wait for the modal open animation

  const line1 = `${member.group} · ${member.role}`;
  const name = member.name;
  const dept = member.department || "";
  const desc = member.description || "";

  const t1 = START;
  const t2 = t1 + line1.length * SPEED;
  const t3 = t2 + name.length * SPEED;
  const t4 = t3 + dept.length * SPEED;
  const tEnd = t4 + desc.length * SPEED;

  // Focus areas, skills and footer appear after the text is fully typed
  useEffect(() => {
    const id = setTimeout(() => setTypingDone(true), tEnd + 100);
    return () => clearTimeout(id);
  }, [tEnd]);

  const reveal = (delay, extra = "") => ({
    className: `transition-all duration-500 ease-out ${extra} ${
      typingDone ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
    }`,
    style: { transitionDelay: typingDone ? `${delay}ms` : "0ms" },
  });

  return createPortal(
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-black/70 p-2 backdrop-blur-sm transition-opacity duration-300 sm:p-4 lg:p-8 ${
        show ? "opacity-100" : "opacity-0"
      }`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={member.name}
    >
      {/* Height is automatic: grows with content, scrolls only if taller than the screen */}
      <div
        className={`relative flex max-h-[94svh] w-full max-w-6xl flex-col overflow-y-auto rounded-2xl bg-[#F8F5E9] shadow-2xl transition-all duration-300 ease-out md:max-h-[90svh] md:min-h-[480px] md:flex-row md:overflow-hidden ${
          show
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#063D2B] text-xl leading-none text-[#F8F5E9] shadow-md transition hover:bg-[#0A5A40]"
        >
          ×
        </button>

        {/* Profile image (stretches to the height of the text side) */}
        <div
          className={`relative h-[42svh] max-h-[380px] min-h-[220px] shrink-0 overflow-hidden bg-[#E9EBDD] transition-all duration-700 ease-out md:h-auto md:max-h-none md:min-h-[480px] md:w-[48%] ${
            show ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
        >
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="absolute inset-0 h-full w-full object-contain object-center"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center text-7xl font-semibold tracking-wide text-[#64816B] sm:text-8xl">
              {initials(member.name)}
            </span>
          )}
        </div>

        {/* Profile information */}
        <div className="flex min-h-0 flex-col p-5 sm:p-8 md:w-[52%] md:overflow-y-auto md:p-10 lg:p-14">
          <div className="my-auto">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#64816B]">
              <Typewriter text={line1} delay={t1} speed={SPEED} />
            </p>

            <h3 className="text-2xl font-semibold tracking-tight text-[#063D2B] sm:text-3xl lg:text-4xl">
              <Typewriter text={name} delay={t2} speed={SPEED} />
            </h3>

            {dept && (
              <p className="mt-3 text-xs font-medium uppercase tracking-wider text-[#849486]">
                <Typewriter text={dept} delay={t3} speed={SPEED} />
              </p>
            )}

            <p className="mt-4 text-sm leading-7 text-[#647568] sm:text-base lg:text-lg lg:leading-8">
              <Typewriter text={desc} delay={t4} speed={SPEED} />
            </p>

            {member.focus?.length > 0 && (
              <div {...reveal(0, "mt-6")}>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#063D2B]">
                  Focus Areas
                </p>

                <div className="flex flex-wrap gap-2">
                  {member.focus.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-[#063D2B]/15 bg-white px-3 py-1 text-xs font-medium text-[#063D2B] sm:text-sm"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {member.skills?.length > 0 && (
              <div {...reveal(150, "mt-6")}>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#063D2B]">
                  Technical Skills
                </p>

                <div className="flex flex-wrap gap-2">
                  {member.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[#64816B]/30 bg-[#E9EBDD] px-3 py-1 text-xs font-medium text-[#063D2B] sm:text-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div
              {...reveal(
                300,
                "mt-6 border-t border-[#063D2B]/10 pt-4 text-xs text-[#849486]"
              )}
            >
              Part of the M9VENDS {member.group.toLowerCase()}
              {member.department ? ` · ${member.department}` : ""}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function TeamInfo() {
  const [selected, setSelected] = useState(null);
  const closeModal = () => setSelected(null);

  return (
    <>
      <SceneStack>
        {/* Page Introduction */}
        <section className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[#063D2B] pb-12 pt-10 sm:pb-24 sm:pt-28">
          <div className={CONTAINER}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#A2EE29] sm:mb-4">
              The People Behind M9VENDS
            </p>

            <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-[#F8F5E9] sm:text-5xl lg:text-6xl">
              Different minds.
              <span className="block text-[#A8C9A9]">
                One shared direction.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-[#D8DDCE] sm:mt-6 sm:text-lg sm:leading-8">
              Meet the people bringing together ideas, engineering, design, and
              technology to shape the future of smart vending and automation.
            </p>
          </div>

          <div className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full border border-white/10 sm:h-80 sm:w-80" />
          <div className="pointer-events-none absolute -bottom-12 -right-8 h-48 w-48 rounded-full border border-white/10 sm:h-64 sm:w-64" />
        </section>

        {/* Leadership */}
        <section className="flex flex-1 flex-col justify-center py-10 sm:py-24">
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Leadership"
              title="Guiding the vision"
              description="The leadership team brings together the direction, experience, and coordination behind M9VENDS."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {leadership.map((member) => (
                <MemberCard
                  key={member.name}
                  member={member}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="flex flex-1 flex-col justify-center bg-[#E9EBDD] py-10 sm:py-24">
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Our Team"
              title="People who make it happen"
              description="A collaborative team working across software, management, research, design, and mechanics."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <MemberCard
                  key={member.name}
                  member={member}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Mentors */}
        <section className="flex flex-1 flex-col justify-center bg-[#063D2B] py-10 sm:py-24">
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Mentorship"
              title="Learning through guidance"
              description="We value the guidance, knowledge, and perspectives that help us approach challenges with clarity and keep improving our work."
              light
            />

            <div className="max-w-3xl rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-9">
              <p className="text-sm leading-7 text-[#D8DDCE] sm:text-base sm:leading-8">
                Mentorship is an important part of our development journey.
                Through guidance and shared learning, we continue to strengthen
                our ideas, technical understanding, and approach to building
                practical solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Collaborators & Partners */}
        <section className="flex flex-1 flex-col justify-center py-10 sm:py-24">
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Working Together"
              title="Collaborators & Partners"
              description="Building meaningful connections with people and organisations who share an interest in innovation, engineering, and practical technology."
            />

            <div className="rounded-2xl border border-[#063D2B]/10 bg-white p-5 sm:p-10">
              <p className="max-w-3xl text-sm leading-7 text-[#647568] sm:text-base">
                Collaboration helps bring different perspectives and expertise
                together. We believe that strong partnerships and open exchange
                of ideas play an important role in developing thoughtful,
                scalable automation solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="flex flex-1 flex-col justify-center pb-10 sm:pb-24">
          <div className={CONTAINER}>
            <div className="overflow-hidden rounded-2xl bg-[#E9EBDD] px-5 py-10 text-center sm:px-12 sm:py-16">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#64816B]">
                One Team · Shared Purpose
              </p>

              <h2 className="mx-auto max-w-2xl text-2xl font-semibold tracking-tight text-[#063D2B] sm:text-4xl">
                Building better possibilities, together.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#647568] sm:mt-5 sm:text-base">
                Every idea, contribution, and perspective helps shape what we
                create next.
              </p>
            </div>
          </div>
        </section>
      </SceneStack>

      {selected && <MemberModal member={selected} onClose={closeModal} />}
    </>
  );
}