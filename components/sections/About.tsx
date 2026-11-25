import SectionHeading from "@/components/ui/SectionHeading";
import { ABOUT_HIGHLIGHTS } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#F5F5F7] border-b border-[#E5E7EB]">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="01" eyebrow="About Nexvora" title="Who We Are" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-lg md:text-xl font-medium text-[#181A1F] leading-relaxed">
              Nexvora is a digital studio focused on helping UMKM and startups establish a professional digital presence.
            </p>
            <p className="mt-4 text-sm md:text-base text-[#5F5F5F] leading-relaxed">
              We provide website development and digital profile services with modern design, responsive experiences, affordable pricing, and transparent project management.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB] bg-white">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <div key={item.title} className="p-6 md:p-8 flex gap-6 items-start">
                <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#9CA3AF]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#181A1F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5F5F5F] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}