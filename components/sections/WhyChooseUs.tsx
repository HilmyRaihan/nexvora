import SectionHeading from "@/components/ui/SectionHeading";
import { WHY_CHOOSE_US } from "@/lib/constants";

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-[#F5F5F7] border-b border-[#E5E7EB]">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="04" eyebrow="Value Proposition" title="Why Choose Nexvora?" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E5E7EB] bg-white">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.number}
              className="p-8 border-r border-b border-[#E5E7EB] hover:bg-[#F5F5F7]/60 transition-colors"
            >
              <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#181A1F]/20">
                {item.number}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#181A1F]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#5F5F5F] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}