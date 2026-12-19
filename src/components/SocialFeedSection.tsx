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
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type { SocialPlatform } from "@/lib/types";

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
      className="border-t border-[#111827]/[0.08] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#24427A]">
              {t.socialSection.badge}
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#111827] sm:text-[36px]">
              {t.socialSection.title}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#374151]">
              {t.socialSection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["all", "instagram", "facebook"] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-[13px] font-medium capitalize transition-colors duration-150 ${
                    active
                      ? "border-[#24427A] bg-[#24427A] text-white"
                      : "border-[#111827]/[0.1] bg-[#F8F9FB] text-[#374151] hover:bg-[#F7F8FA] hover:text-[#111827]"
                  }`}
                >
                  {tab === "instagram" && (
                    <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
                  )}
                  {tab === "facebook" && (
                    <Facebook className="h-3.5 w-3.5" strokeWidth={1.5} />
                  )}
                  <span>{tab === "all" ? t.socialSection.allFeeds : tab}</span>
                </button>
              );
            })}
            <Link
              href="/admin#meta-sync"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#111827]/[0.1] bg-white px-3.5 text-[13px] font-medium text-[#111827] transition-colors duration-150 hover:bg-[#F7F8FA]"
            >
              <RefreshCw className="h-3.5 w-3.5 text-[#64748B]" strokeWidth={1.5} />
              <span>Social Feed Manager</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#111827]/[0.08] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-[border-color,box-shadow] duration-150 hover:border-[#24427A]/35 hover:shadow-[0_8px_24px_rgba(17,24,39,0.06)]"
            >
              <div>
                {post.imageUrl ? (
                  <div className="relative h-52 w-full overflow-hidden bg-[#EBEEF2]">
                    <Image
                      src={assetPath(post.imageUrl)}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-52 flex-col justify-between border-b border-[#111827]/[0.08] bg-[#F7F8FA] p-6">
                    <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                      <span className="capitalize">{post.platform}</span>
                      <span>{post.tag}</span>
                    </div>
                    <h3 className="line-clamp-2 text-[18px] font-semibold leading-snug text-[#111827]">
                      {post.title}
                    </h3>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between gap-3 text-[12px] text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5 font-medium capitalize text-[#374151]">
                      {post.platform === "instagram" ? (
                        <Instagram className="h-3.5 w-3.5 text-[#24427A]" strokeWidth={1.5} />
                      ) : (
                        <Facebook className="h-3.5 w-3.5 text-[#24427A]" strokeWidth={1.5} />
                      )}
                      {post.platform}
                    </span>
                    <span className="rounded-md border border-[#111827]/[0.08] bg-[#F4F5F7] px-2 py-0.5 text-[11px] font-medium text-[#374151]">
                      {post.tag}
                    </span>
                  </div>

                  {post.imageUrl && (
                    <h3 className="mt-3 text-[18px] font-semibold leading-snug text-[#111827]">
                      {post.title}
                    </h3>
                  )}
                  <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-[#374151]">
                    {post.caption}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#111827]/[0.08] px-6 py-4 text-[12px] text-[#64748B]">
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#111827]">
                    <Heart className="h-3.5 w-3.5 text-[#64748B]" strokeWidth={1.5} />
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
                  className="inline-flex items-center gap-1 font-medium text-[#24427A] transition-colors duration-150 hover:text-[#1B325E]"
                >
                  <span>{t.socialSection.viewPost}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
