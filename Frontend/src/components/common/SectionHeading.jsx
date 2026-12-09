export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  className = "",
}) {
  return (
    <div className={`mb-10 max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${light ? "text-[#69D225]" : "text-[#64816B]"
            }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`text-3xl font-semibold tracking-tight sm:text-4xl ${light ? "text-[#F8F5E9]" : "text-[#063D2B]"
          }`}
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-sm leading-7 sm:text-base ${light ? "text-[#D8DDCE]" : "text-[#647568]"
            }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

