"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";
import WarpText from "./WarpText";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "all",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative bg-white border-b border-[#E5E7EB] pt-16 pb-24 md:pt-24 md:pb-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-8">
          <p className="hero-stagger text-xs font-semibold uppercase tracking-[0.25em] text-[#5F5F5F] mb-6">
            NEXVORA — Digital Solutions &amp; Web Development Studio
          </p>
          <WarpText
            as="h1"
            className="hero-stagger text-[#181A1F] font-[family-name:var(--font-display)]"
            text={"Turning Ideas\nInto Real Solutions."}
            textAlign="left"
            warpStrength={0.08}
            warpScale={1.7}
            speed={0.55}
            lens="bulge"
            pointerInfluence={0.42}
            pointerStrength={0.38}
            refraction={0.018}
            chromatic={0.35}
            idleDrift={0.2}
            ripple
            clickRipple
            intro
            fontSize="116px"
            fontWeight={800}
            style={{ height: "320px" }}
            fontFamily="inherit"
            letterSpacing="-0.06em"
            lineHeight={0.9}
          />
          <div className="hero-stagger mt-6 h-[3px] w-20 bg-[#181A1F]" />
          <p className="hero-stagger mt-6 text-base md:text-lg text-[#5F5F5F] max-w-2xl leading-relaxed">
            We help businesses build their digital presence through modern websites, creative design, and affordable digital solutions.
          </p>

          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-3 bg-[#181A1F] text-white text-xs font-semibold uppercase tracking-widest px-7 py-4 hover:bg-[#2A2E3B] transition-colors"
            >
              Explore Our Services
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-[#181A1F] text-[#181A1F] text-xs font-semibold uppercase tracking-widest px-7 py-4 hover:bg-[#F5F5F7] transition-colors"
            >
              Start Your Project
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="hero-stagger lg:col-span-4 bg-[#181A1F] text-white p-8 border border-[#181A1F]">
          <span className="text-xs uppercase tracking-[0.2em] text-gray-400 block mb-4">
            Studio Focus
          </span>
          <ul className="space-y-4 text-sm border-t border-white/15 pt-4">
            <li className="flex justify-between">
              <span className="text-gray-400">01</span>
              <span className="font-medium">Landing Page Development</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-400">02</span>
              <span className="font-medium">Company Profile Website</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-400">03</span>
              <span className="font-medium">Digital Company Profile (PDF)</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-400">04</span>
              <span className="font-medium">Domain, Hosting &amp; Support</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}