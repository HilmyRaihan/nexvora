import Image from "next/image";
import { NAV_LINKS, SERVICES, CONTACT_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#181A1F] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <Image
            src="/logo/nexvora-logo.png"
            alt="NEXVORA"
            width={110}
            height={44}
            className="h-9 w-auto object-contain brightness-0 invert mb-5"
          />
          <p className="text-sm text-gray-400 leading-relaxed">
            Digital solutions &amp; web development studio helping UMKM and startups build a credible, modern, and responsive digital presence.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-5">
            Quick Navigation
          </h3>
          <ul className="space-y-3 text-sm text-gray-300">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-5">
            Services
          </h3>
          <ul className="space-y-3 text-sm text-gray-300">
            {SERVICES.map((service) => (
              <li key={service.number}>
                <a href="#services" className="hover:text-white transition-colors">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-5">
            Contact &amp; Social
          </h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp: {CONTACT_INFO.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 px-6 md:px-10 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
        <p>&copy; 2026 NEXVORA Studio. All rights reserved.</p>
        <p className="tracking-wider uppercase">Digital Solutions &amp; Web Development</p>
      </div>
    </footer>
  );
}