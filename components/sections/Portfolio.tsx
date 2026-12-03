import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const companyProfiles = [
  {
    title: "Dark Series company profile",
    description: "for who like dark and bold design and professional impression.",
    href: "/company-profiles/company-profile-1-long-page.pdf",
    preview: "/company-profiles/company-profile-1-preview.webp",
  },
  {
    title: "Light Series company profile.",
    description: "for who like light and clean design.",
    href: "/company-profiles/company-profile-2.pdf",
    preview: "/company-profiles/company-profile-2-preview.webp",
  },
  {
    title: "Article Style company profile",
    description: "recomended for digital creatives, agencies, and startups.",
    href: "/company-profiles/long-company-profile-3.pdf",
    preview: "/company-profiles/company-profile-3-preview.webp",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 md:py-28 bg-[#F5F5F7] border-b border-[#E5E7EB]">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="06" eyebrow="Showcase" title="Selected Works" />

        <p className="mb-4 max-w-3xl text-sm md:text-base text-[#5F5F5F] leading-relaxed">
          Lihat contoh company profile berikut sebagai referensi desain. Dokumen ini adalah contoh dan bukan profil resmi Nexvora.
        </p>

        <p className="mb-8 border-l-4 border-amber-500 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
          <strong>PERHATIAN:</strong> Konten gambar dalam desain dummy sengaja diekspor dalam kualitas rendah (blur) untuk menghindari plagiarisme.
        </p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {companyProfiles.map((profile) => (
            <article key={profile.href} className="flex flex-col border border-[#E5E7EB] bg-white">
              <a
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Lihat pratinjau ${profile.title} (PDF, membuka tab baru)`}
                className="group relative block aspect-[16/9] overflow-hidden border-b border-[#E5E7EB] bg-[#F5F5F7]"
              >
                <Image
                  src={profile.preview}
                  alt={`Pratinjau halaman pertama ${profile.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </a>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <FileText className="mb-6 h-6 w-6 text-[#181A1F]" strokeWidth={1.75} />
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#181A1F]">
                  {profile.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5F5F5F]">
                  {profile.description}
                </p>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Lihat ${profile.title} (PDF, membuka tab baru)`}
                  className="mt-6 inline-flex w-fit items-center gap-2 border border-[#181A1F] px-4 py-3 text-xs font-semibold uppercase tracking-widest text-[#181A1F] transition-colors hover:bg-[#181A1F] hover:text-white"
                >
                  Lihat PDF
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}