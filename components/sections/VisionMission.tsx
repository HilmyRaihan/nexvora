import SectionHeading from "@/components/ui/SectionHeading";
import { VISION_MISSION } from "@/lib/constants";

export default function VisionMission() {
  return (
    <section className="py-20 md:py-28 bg-[#181A1F] text-white">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="02" eyebrow="Direction" title="Vision & Mission" dark />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 bg-[#2A2E3B] p-8 md:p-10 border border-white/10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              Our Vision
            </span>
            <blockquote className="mt-4 font-[family-name:var(--font-display)] text-xl md:text-2xl font-semibold leading-snug text-white">
              &ldquo;{VISION_MISSION.vision}&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 block mb-6">
              Our Mission
            </span>
            <ol className="divide-y divide-white/10 border-t border-b border-white/10">
              {VISION_MISSION.missions.map((mission, idx) => (
                <li key={idx} className="py-4 flex items-start gap-5">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-gray-400">
                    0{idx + 1}
                  </span>
                  <span className="text-sm md:text-base text-gray-200 leading-relaxed">
                    {mission}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}