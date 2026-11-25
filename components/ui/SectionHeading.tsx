interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  dark?: boolean;
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  dark = false,
}: SectionHeadingProps) {
  return (
    
    <div className="reveal-up mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between border-b pb-6 border-current/15">
      <div>
        <span
          className={`block text-xs font-semibold tracking-[0.2em] uppercase mb-3 ${
            dark ? "text-gray-400" : "text-[#5F5F5F]"
          }`}
        >
          {eyebrow}
        </span>
        <h2
          className={`font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight uppercase ${
            dark ? "text-white" : "text-[#181A1F]"
          }`}
        >
          {title}
        </h2>
        <div
          className={`mt-4 h-[2px] w-14 ${
            dark ? "bg-white" : "bg-[#181A1F]"
          }`}
        />
      </div>
      <span
        aria-hidden="true"
        className={`font-[family-name:var(--font-display)] text-5xl md:text-6xl font-extrabold leading-none mt-4 md:mt-0 select-none ${
          dark ? "text-white/15" : "text-[#181A1F]/10"
        }`}
      >
        {index}
      </span>
    </div>
  );
}