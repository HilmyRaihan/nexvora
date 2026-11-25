import SectionHeading from "@/components/ui/SectionHeading";
import { WORK_PROCESS } from "@/lib/constants";

export default function Process() {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E5E7EB]">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="05" eyebrow="Workflow" title="How We Work" />

        <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
          {WORK_PROCESS.map((item) => (
            <div
              key={item.step}
              className="py-6 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-2 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#181A1F]">
                {item.step}
              </div>
              <div className="md:col-span-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#181A1F]">
                {item.title}
              </div>
              <div className="md:col-span-6 text-sm md:text-base text-[#5F5F5F]">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}