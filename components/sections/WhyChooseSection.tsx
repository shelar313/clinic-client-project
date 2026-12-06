"use client";

import {
  ClipboardCheck,
  MessageSquareHeart,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import { whyChooseItems, type WhyChooseItem } from "@/content/clinic";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";

const iconMap: Record<WhyChooseItem["icon"], typeof Stethoscope> = {
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  clipboard: ClipboardCheck,
  shield: ShieldCheck,
  message: MessageSquareHeart,
  star: Star,
};

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#2B2A28] py-16 text-[#FBF4F2] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetric sticky editorial header on left */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <SectionEyebrow label="Why Choose Us" dark />
            <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-normal text-[#FBF4F2] sm:text-4xl lg:text-[2.85rem]">
              Thoughtful care without{" "}
              <em className="italic text-[#D59F9D]">rushed promises.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#FBF4F2]/75 sm:text-base">
              Clear medical advice, gentle procedures, and steady follow-ups in
              Ravet.
            </p>
            <div className="mt-6 h-[1px] w-20 bg-[#D59F9D]/50" />
          </Reveal>

          {/* 6 translucent cards with rose icon tiles */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {whyChooseItems.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.id} delay={0.04 * idx}>
                  <article className="flex h-full flex-col justify-between rounded-[22px] border border-[#D59F9D]/25 bg-white/[0.04] p-6 transition-colors hover:border-[#D59F9D]/55 hover:bg-white/[0.07]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D59F9D]/18 border border-[#D59F9D]/35 text-[#D59F9D]">
                          <Icon className="h-5 w-5" strokeWidth={1.7} />
                        </span>
                        <span className="font-serif text-lg italic text-[#D59F9D]/70">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl font-normal text-[#FBF4F2]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#FBF4F2]/75">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
