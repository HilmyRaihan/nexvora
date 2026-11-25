import { FolderOpen, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { CONTACT_INFO } from "@/lib/constants";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-28 bg-[#F5F5F7] border-b border-[#E5E7EB]">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="06" eyebrow="Showcase" title="Selected Works" />

        <div className="bg-white border border-[#E5E7EB] p-12 md:p-16 text-center max-w-3xl mx-auto">
          <div className="w-12 h-12 mx-auto bg-[#F5F5F7] border border-[#E5E7EB] flex items-center justify-center mb-6">
            <FolderOpen className="w-5 h-5 text-[#181A1F]" strokeWidth={1.75} />
          </div>
          <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#181A1F]">
            Portfolio Showcase In Preparation
          </h3>
          <p className="mt-3 text-sm md:text-base text-[#5F5F5F] leading-relaxed">
            Dokumentasi proyek klien resmi sedang dalam tahap kurasi. Hubungi tim kami untuk meminta contoh konsep desain yang sesuai dengan kebutuhan industri Anda.
          </p>
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 bg-[#181A1F] text-white text-xs font-semibold uppercase tracking-widest px-6 py-3.5 hover:bg-[#2A2E3B] transition-colors"
          >
            Request Concept Preview
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </section>
  );
}