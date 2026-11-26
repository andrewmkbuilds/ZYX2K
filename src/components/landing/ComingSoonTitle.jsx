const TEXT = "COMING SOON";

export default function ComingSoonTitle() {
  return (
    <h1 className="relative mt-1 text-center font-display text-[clamp(1.6rem,8vw,3.9rem)] uppercase leading-[0.94] tracking-[-0.01em] text-white">
      <span className="sr-only">ZYX2K — Coming Soon</span>
      <span aria-hidden="true" className="relative inline-block">
        {TEXT.split("").map((char, index) => (
          <span
            key={index}
            className="title-letter"
            style={{ animationDelay: `${200 + index * 60}ms` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </h1>
  );
}