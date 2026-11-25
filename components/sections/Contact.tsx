import { MessageSquare, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { CONTACT_INFO } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading
          index="08"
          eyebrow="Start Collaboration"
          title="Let's Build Something Together."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#181A1F] text-white p-8 md:p-14">
          <div className="lg:col-span-7">
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl">
              Have an idea for your business? Let&apos;s turn it into a professional digital experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-300">
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-400">
                  WhatsApp Business
                </span>
                <span className="font-semibold text-white">
                  {CONTACT_INFO.whatsappDisplay}
                </span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest text-gray-400">
                  Social Channels
                </span>
                <div className="flex gap-4 font-semibold text-white">
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-gray-300"
                  >
                    Instagram
                  </a>
                  <a
                    href={CONTACT_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-gray-300"
                  >
                    TikTok
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-[#181A1F] text-xs font-bold uppercase tracking-widest px-8 py-5 hover:bg-gray-200 transition-colors"
            >
              <MessageSquare className="w-4 h-4" strokeWidth={2} />
              Discuss Your Project
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}