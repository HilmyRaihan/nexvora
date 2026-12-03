import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { TEAM_MEMBERS } from "@/lib/constants";

export default function Team() {
  return (
    <section id="team" className="py-20 md:py-28 bg-white border-b border-[#E5E7EB]">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="07" eyebrow="Our Team" title="Meet The Team" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.filter(
            (member) => member.name.trim().length > 0 && member.image.trim().length > 0,
          ).map((member) => (
            <div key={member.name} className="border border-[#E5E7EB] bg-[#F5F5F7] flex flex-col">
              <div className="aspect-[4/5] relative bg-[#E5E7EB] overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 bg-white flex-1 border-t border-[#E5E7EB]">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#181A1F]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5F5F5F] mt-1">
                  {member.role}
                </p>
                {member.bio && (
                  <p className="mt-3 text-sm text-[#5F5F5F] leading-relaxed">
                    {member.bio}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}