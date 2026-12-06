"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Building2,
  Droplets,
  Flower2,
  Play,
  Sparkles,
  Sun,
} from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { clinicImages } from "@/content/images";
import {
  instagramHighlights,
  instagramPosts,
  instagramProfile,
  type InstagramHighlight,
} from "@/content/instagram";
import { Reveal, SectionEyebrow } from "../EditorialPrimitives";

const highlightIconMap: Record<InstagramHighlight["icon"], typeof Sparkles> = {
  clinic: Building2,
  skin: Sparkles,
  hair: Droplets,
  laser: Sun,
  bridal: Flower2,
};

export function InstagramSection() {
  const [showAll, setShowAll] = useState(false);
  const visiblePosts = showAll ? instagramPosts : instagramPosts.slice(0, 4);

  return (
    <section id="instagram" className="bg-white py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto">
            <SectionEyebrow label="From our Instagram" />
            <p className="mt-3 text-sm text-[#5E5A59]">
              Clinic reels, skincare notes, and everyday care from Ravet.
            </p>
          </div>
        </Reveal>

        {/* Profile Header Row */}
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-b border-[#D59F9D]/30 pb-6">
          <a
            href={instagramProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 min-w-0"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#D59F9D] bg-white shadow-2xs">
              <Image
                src={clinicImages.brandLogo.src!}
                alt={clinicImages.brandLogo.alt}
                width={56}
                height={56}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-serif text-xl sm:text-2xl font-medium text-[#2B2A28] group-hover:text-[#A85558] transition-colors truncate">
                @{instagramProfile.handle}
              </p>
              <p className="text-xs sm:text-sm text-[#5E5A59] truncate">
                {instagramProfile.bio}
              </p>
            </div>
          </a>

          {/* Highlights row */}
          <div className="flex items-center gap-4 overflow-x-auto pb-1">
            {instagramHighlights.map((hl) => {
              const Icon = highlightIconMap[hl.icon];
              return (
                <a
                  key={hl.id}
                  href={hl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex shrink-0 flex-col items-center gap-1.5 text-center"
                >
                  <div className="relative h-14 w-14 rounded-full border-[1.5px] border-[#A85558]/65 p-0.5 transition-transform duration-200 group-hover:scale-105">
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#F4E1DF]">
                      {hl.image ? (
                        <Image
                          src={hl.image}
                          alt={hl.title}
                          fill
                          sizes="56px"
                          className="object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <Icon
                          className="h-5 w-5 text-[#A85558]"
                          strokeWidth={1.6}
                        />
                      )}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[#2B2A28] group-hover:text-[#A85558]">
                    {hl.title}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* 4-column Reel grid using official Instagram embeds (or local images if supplied) */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePosts.map((post, idx) => (
            <Reveal key={post.id} delay={0.03 * idx}>
              {post.image ? (
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${post.title} on Instagram`}
                  className="group relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[20px] border border-[#D59F9D]/45 bg-[#FBF4F2] transition-all hover:-translate-y-0.5 hover:border-[#A85558]/70 hover:shadow-[0_14px_30px_rgba(43,42,40,0.08)]"
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {post.isReel && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#2B2A28] shadow-md transition-transform duration-200 group-hover:scale-110"
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-[#2B2A28] text-[#2B2A28]" />
                    </span>
                  )}
                </a>
              ) : (
                <div className="relative overflow-hidden rounded-[20px] border border-[#D59F9D]/45 bg-white shadow-[0_8px_24px_rgba(43,42,40,0.04)]">
                  <iframe
                    src={post.embedUrl}
                    title={post.title}
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    className="h-[460px] w-full border-0 bg-[#FBF4F2]"
                  />
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sr-only"
                  >
                    Open {post.title} on Instagram
                  </a>
                </div>
              )}
            </Reveal>
          ))}
        </div>

        {/* Bottom action buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {instagramPosts.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-11 items-center justify-center rounded-full border border-[#2B2A28]/25 bg-[#2B2A28] px-6 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#3f3d3a]"
            >
              {showAll ? "Show Less" : "Load More"}
            </button>
          )}

          <a
            href={instagramProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#A85558] px-6 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#8F4447]"
          >
            <InstagramIcon className="h-4 w-4" strokeWidth={1.75} />
            Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
