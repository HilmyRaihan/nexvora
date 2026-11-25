import Image from "next/image";
import { User } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TEAM_MEMBERS } from "@/lib/constants";

export default function Team() {
  return (
    <section id="team" className="py-20 md:py-28 bg-white border-b border-[#E5E7EB]">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="07" eyebrow="Founders" title="Meet The Team" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <div key={idx} className="border border-[#E5E7EB] bg-[#F5F5F7] flex flex-col">
              <div className="aspect-[4/5] relative bg-[#E5E7EB] flex items-center justify-center overflow-hidden">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                ) : (
                  <div className="text-center p-6">
                    <User className="w-10 h-10 mx-auto text-[#9CA3AF]" strokeWidth={1.5} />
                    <span className="mt-2 block text-xs uppercase tracking-widest text-[#5F5F5F]">
                      Founder Photo 0{idx + 1}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6 bg-white flex-1 border-t border-[#E5E7EB]">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#181A1F]">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5F5F5F] mt-1">
                  {member.role}
                </p>
                <p className="mt-3 text-sm text-[#5F5F5F] leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}