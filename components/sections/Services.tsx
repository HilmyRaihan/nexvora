"use client";

import { useRef } from "react";
import gsap from "gsap";

import { Check, Clock, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES, CONTACT_INFO } from "@/lib/constants";

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white border-b border-[#E5E7EB]"
    >
      <div className="reveal-up max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="03" eyebrow="Packages & Pricing" title="Our Services" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className={`reveal-up p-8 md:p-10 border flex flex-col justify-between transition-colors ${
                service.featured
                  ? "bg-[#181A1F] text-white border-[#181A1F]"
                  : "bg-[#F5F5F7] text-[#181A1F] border-[#E5E7EB]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`font-[family-name:var(--font-display)] text-sm font-bold ${
                      service.featured ? "text-gray-400" : "text-[#5F5F5F]"
                    }`}
                  >
                    {service.number}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 border ${
                      service.featured
                        ? "border-white/20 text-gray-300"
                        : "border-[#E5E7EB] bg-white text-[#5F5F5F]"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                    {service.duration}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold">
                  {service.price}
                </p>

                <ul
                  className={`mt-8 pt-6 border-t space-y-3 text-sm ${
                    service.featured ? "border-white/15" : "border-[#E5E7EB]"
                  }`}
                >
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          service.featured ? "text-white" : "text-[#181A1F]"
                        }`}
                        strokeWidth={2}
                      />
                      <span className={service.featured ? "text-gray-200" : "text-[#5F5F5F]"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-10 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest py-4 px-6 transition-colors ${
                  service.featured
                    ? "bg-white text-[#181A1F] hover:bg-gray-200"
                    : "bg-[#181A1F] text-white hover:bg-[#2A2E3B]"
                }`}
              >
                Choose Package
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}