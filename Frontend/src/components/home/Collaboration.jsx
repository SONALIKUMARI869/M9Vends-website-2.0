import { Link } from "react-router-dom";

const collaborators = [
  "Lavish Goyal",
  "Rishi Mishra",
  "Durgesh Varule",
  "Aanchal Naiwatia",
  "Sneha Singh",
  "Sonali Kumari",
  "Soumyadipt Sharma",
  "Shreyanshu Sahu",
];

export default function Collaboration() {
  return (
    <section className="flex flex-1 flex-col justify-center bg-[#F8F5E9] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">

          {/* Introduction */}
          <div className="max-w-md">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#64816B]">
              <span className="h-px w-8 bg-[#64816B]" />
              People & Collaboration
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#063D2B] sm:text-4xl lg:text-5xl">
              Progress is built together.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#53675A] sm:text-base">
              Ideas grow through conversations, shared knowledge and
              collaboration. Different perspectives and contributions
              help shape the journey of developing practical vending
              and automation solutions.
            </p>

            <Link
              to="/team"
              className="mt-5 inline-flex items-center gap-3 border-b border-[#64816B] pb-1 text-sm font-semibold text-[#063D2B] transition-colors duration-300 hover:border-[#063D2B]"
            >
              Meet Our Team
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* People List */}
          <div>
            <div className="flex items-center justify-between border-b border-[#C8D2C2] pb-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64816B]">
                People Behind the Journey
              </span>

              <span className="text-xs tabular-nums text-[#64816B]">
                01 — {String(collaborators.length).padStart(2, "0")}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              {collaborators.map((person, index) => (
                <article
                  key={person}
                  className={`group flex min-h-[56px] items-center gap-3 border-b border-[#D8DDCE] py-3 transition-all duration-300 hover:pl-2 ${index % 2 === 0
                      ? "sm:mr-4 sm:border-r sm:border-[#D8DDCE] sm:pr-4"
                      : "sm:ml-4 sm:pl-4"
                    }`}
                >
                  <span className="text-[10px] font-semibold tabular-nums text-[#8A9C88] transition-colors duration-300 group-hover:text-[#063D2B]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-sm font-medium tracking-tight text-[#244B38] transition-colors duration-300 group-hover:text-[#64816B] sm:text-base">
                    {person}
                  </h3>
                </article>
              ))}
            </div>

            <p className="mt-4 text-[11px] leading-5 text-[#748575]">
              Built through shared knowledge, individual contributions
              and collaborative effort.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
