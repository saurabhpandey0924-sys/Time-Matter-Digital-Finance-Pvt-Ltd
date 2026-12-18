"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  Facebook,
  Heart,
  Instagram,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type { SocialPlatform } from "@/lib/types";

const MEDIA_GRADIENTS: Record<string, string> = {
  "gradient-navy": "from-[#0284C7] via-[#0EA5E9] to-[#38BDF8]",
  "gradient-emerald": "from-[#0369A1] via-[#0284C7] to-[#38BDF8]",
  "gradient-cobalt": "from-[#0EA5E9] via-[#38BDF8] to-[#7DD3FC]",
};

export function SocialFeedSection() {
  const { socialPosts } = usePortalStore();
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | SocialPlatform>("all");

  const visiblePosts = socialPosts.filter(
    (post) => post.isVisible && (filter === "all" || post.platform === filter)
  );

  return (
    <section
      id="social"
      className="border-t border-[#DCEBFA] bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#F0F7FF] px-3.5 py-1.5 text-xs font-bold text-[#0369A1]">
              <span className="h-2 w-2 rounded-full bg-[#0284C7] animate-pulse" />
              <span>{t.socialSection.badge}</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
              {t.socialSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#47637E]">
              {t.socialSection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {(["all", "instagram", "facebook"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold capitalize transition-all ${
                  filter === tab
                    ? "bg-[#0284C7] text-white shadow-sm"
                    : "border border-[#BAE6FD] bg-[#F8FBFF] text-[#33516E] hover:bg-white"
                }`}
              >
                {tab === "instagram" && <Instagram className="h-3.5 w-3.5" />}
                {tab === "facebook" && <Facebook className="h-3.5 w-3.5" />}
                <span>{tab === "all" ? t.socialSection.allFeeds : tab}</span>
              </button>
            ))}
            <Link
              href="/admin#meta-sync"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] px-4 py-2 text-xs font-bold text-[#0369A1] transition-colors hover:bg-[#E0F2FE]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Social Feed Manager</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCEBFA] bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#7DD3FC] hover:shadow-md"
            >
              {post.imageUrl ? (
                <div className="relative h-56 w-full overflow-hidden bg-[#F0F7FF]">
                  <Image
                    src={assetPath(post.imageUrl)}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F2942]/40 to-transparent" />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F2942] shadow-sm backdrop-blur-sm">
                    {post.platform === "instagram" ? (
                      <Instagram className="h-3 w-3 text-[#C026D3]" />
                    ) : (
                      <Facebook className="h-3 w-3 text-[#0284C7]" />
                    )}
                    <span className="capitalize">{post.platform}</span>
                  </span>
                  <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#0284C7]/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" />
                    {post.tag}
                  </span>
                </div>
              ) : (
                <div
                  className={`relative flex h-56 flex-col justify-between bg-gradient-to-br p-6 text-white ${
                    MEDIA_GRADIENTS[post.mediaStyle] ?? MEDIA_GRADIENTS["gradient-navy"]
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                      {post.platform === "instagram" ? (
                        <Instagram className="h-3 w-3" />
                      ) : (
                        <Facebook className="h-3 w-3" />
                      )}
                      <span className="capitalize">{post.platform}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-semibold text-white">
                      <Sparkles className="h-3 w-3" />
                      {post.tag}
                    </span>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-widest text-[#E0F2FE]">
                      Time Matter Official
                    </p>
                    <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug text-white">
                      {post.title}
                    </h3>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  {post.imageUrl && (
                    <h3 className="mb-2 text-lg font-bold text-[#0F2942]">
                      {post.title}
                    </h3>
                  )}
                  <p className="line-clamp-3 text-sm leading-relaxed text-[#47637E]">
                    {post.caption}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E6F1FD] pt-4 text-xs text-[#47637E]">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0F2942]">
                      <Heart className="h-3.5 w-3.5 text-rose-500" />
                      {post.likes}
                    </span>
                    <span>
                      {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <a
                    href={post.permalink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#0284C7] hover:text-[#0369A1]"
                  >
                    <span>{t.socialSection.viewPost}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
