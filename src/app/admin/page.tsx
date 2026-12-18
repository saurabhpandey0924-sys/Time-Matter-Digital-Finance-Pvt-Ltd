"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Facebook,
  Instagram,
  Lock,
  RefreshCw,
  RotateCcw,
  Settings,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { usePortalStore } from "@/lib/store";
import type { SocialPlatform } from "@/lib/types";
import { socialPostSchema } from "@/lib/validation";

export default function AdminConsolePage() {
  const {
    currentUser,
    loginAsRole,
    loanProducts,
    updateLoanProduct,
    socialPosts,
    publishSocialPost,
    toggleSocialPostVisibility,
    joinRequests,
    updateJoinRequestStatus,
    auditLogs,
    resetDemoState,
  } = usePortalStore();
  const { t } = useLanguage();

  const [platform, setPlatform] = useState<SocialPlatform>("instagram");
  const [postTitle, setPostTitle] = useState("");
  const [postCaption, setPostCaption] = useState("");
  const [postTag, setPostTag] = useState("New Offer");
  const [postPermalink] = useState("https://instagram.com");
  const [postImageUrl, setPostImageUrl] = useState<string | undefined>(undefined);
  const [postError, setPostError] = useState("");
  const [postSuccess, setPostSuccess] = useState("");

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center sm:px-8">
        <div className="rounded-2xl border border-[#DCEBFA] bg-white p-9 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0284C7] text-white">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#0F2942]">
            {t.nav.adminConsole}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#47637E]">
            {t.portals.adminSub}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => loginAsRole("admin")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 py-3 text-sm font-bold text-white hover:bg-[#0369A1]"
            >
              <span>Access Admin Console</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/login?role=admin"
              className="rounded-xl border border-[#BAE6FD] px-6 py-3 text-sm font-semibold text-[#0369A1] hover:bg-[#F0F7FF]"
            >
              {t.nav.portalLogin}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setPostImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    setPostError("");
    setPostSuccess("");

    const parsed = socialPostSchema.safeParse({
      platform,
      title: postTitle,
      caption: postCaption,
      tag: postTag,
      permalink: postPermalink,
    });

    if (!parsed.success) {
      setPostError(parsed.error.issues[0]?.message ?? "Check post fields");
      return;
    }

    publishSocialPost({
      platform: parsed.data.platform,
      title: parsed.data.title,
      caption: parsed.data.caption,
      tag: parsed.data.tag,
      permalink: parsed.data.permalink,
      imageUrl: postImageUrl,
    });

    setPostTitle("");
    setPostCaption("");
    setPostImageUrl(undefined);
    setPostSuccess("Published! Live website Social Feed (#social) updated automatically.");
  };

  return (
    <div className="bg-gradient-to-b from-[#F0F7FF] via-white to-white">
      <div className="mx-auto max-w-7xl space-y-10 px-5 py-10 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-xs sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold text-[#0369A1]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>Admin Control Plane</span>
            </span>
            <h1 className="mt-2.5 text-2xl font-bold text-[#0F2942] sm:text-3xl">
              {t.portals.adminTitle}
            </h1>
            <p className="mt-1 text-xs text-[#47637E]">
              Signed in as {currentUser.name} • {t.portals.adminSub}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/agent"
              className="rounded-xl border border-[#BAE6FD] px-4 py-2.5 text-xs font-bold text-[#0369A1] hover:bg-[#F0F7FF]"
            >
              Open Agent CRM
            </Link>
            <button
              type="button"
              onClick={resetDemoState}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restore Default Data</span>
            </button>
          </div>
        </div>

        <section
          id="meta-sync"
          className="grid grid-cols-1 gap-8 rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-xs lg:grid-cols-12"
        >
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0284C7] text-white">
                <RefreshCw className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0F2942]">
                  Instagram & Facebook Auto-Sync
                </h2>
                <p className="text-xs text-[#47637E]">
                  Publish updates directly to your website social feed
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] p-4 text-xs text-[#0369A1]">
              <p className="font-bold text-[#0F2942]">
                Meta Graph Webhook Endpoint:
              </p>
              <p className="mt-1 text-[11px] font-semibold">
                POST /api/webhooks/meta (X-Hub-Signature-256)
              </p>
            </div>

            <form onSubmit={handlePublishPost} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2.5">
                {(["instagram", "facebook"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-bold capitalize ${
                      platform === p
                        ? "border-[#0284C7] bg-[#0284C7] text-white"
                        : "border-[#BAE6FD] bg-[#F8FBFF] text-[#33516E]"
                    }`}
                  >
                    {p === "instagram" ? (
                      <Instagram className="h-4 w-4" />
                    ) : (
                      <Facebook className="h-4 w-4" />
                    )}
                    <span>{p}</span>
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="Post Headline (e.g. Festive Car Loan @ 8.75%)"
                aria-label="Social post title"
                className="w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />
              <textarea
                rows={3}
                value={postCaption}
                onChange={(e) => setPostCaption(e.target.value)}
                placeholder="Write Instagram/Facebook caption..."
                aria-label="Social post caption"
                className="w-full rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2942]"
              />

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={postTag}
                  onChange={(e) => setPostTag(e.target.value)}
                  placeholder="Tag (e.g. Car Loan)"
                  aria-label="Post category tag"
                  className="rounded-xl border border-[#BAE6FD] bg-[#F8FBFF] px-3.5 py-2 text-xs text-[#0F2942]"
                />
                <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#7DD3FC] bg-[#F8FBFF] px-3 py-2 text-xs font-semibold text-[#0369A1] hover:border-[#0284C7]">
                  <UploadCloud className="h-4 w-4 text-[#0284C7]" />
                  <span>{postImageUrl ? "Image Ready" : "Upload Image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImagePick}
                    className="sr-only"
                  />
                </label>
              </div>

              {postError && <p className="text-xs text-rose-700">{postError}</p>}
              {postSuccess && (
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#0369A1]">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                  <span>{postSuccess}</span>
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-bold text-white hover:bg-[#0369A1]"
              >
                <span>Publish Post → Sync Website Feed</span>
              </button>
            </form>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F2942]">
                Synced Feed Items ({socialPosts.length})
              </h3>
              <Link href="/#social" className="text-xs font-bold text-[#0284C7] underline">
                View on Homepage →
              </Link>
            </div>
            <div className="space-y-3">
              {socialPosts.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCEBFA] bg-[#F8FBFF] p-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-[#BAE6FD] bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase text-[#0369A1]">
                        {post.platform}
                      </span>
                      <span className="text-[11px] text-[#47637E]">
                        {post.externalId}
                      </span>
                    </div>
                    <p className="mt-1.5 truncate text-sm font-bold text-[#0F2942]">
                      {post.title}
                    </p>
                    <p className="truncate text-xs text-[#47637E]">{post.caption}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSocialPostVisibility(post.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold ${
                      post.isVisible
                        ? "border-[#BAE6FD] bg-[#E0F2FE] text-[#0369A1]"
                        : "border-slate-200 bg-white text-slate-500"
                    }`}
                  >
                    {post.isVisible ? (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Visible</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-xs">
          <div className="flex items-center gap-2.5">
            <Settings className="h-5 w-5 text-[#0284C7]" />
            <div>
              <h2 className="text-lg font-bold text-[#0F2942]">
                Dynamic Loan Product Rules (Updates Calculator Live)
              </h2>
              <p className="text-xs text-[#47637E]">
                Modify base interest rates and FOIR multipliers for Personal, Business,
                Home, Mortgage, and Car loans.
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead className="border-b border-[#DCEBFA] bg-[#F0F7FF] font-bold uppercase text-[#0369A1]">
                <tr>
                  <th className="px-4 py-3.5">Product</th>
                  <th className="px-4 py-3.5">Min Rate (%)</th>
                  <th className="px-4 py-3.5">Default Rate (%)</th>
                  <th className="px-4 py-3.5">Max Rate (%)</th>
                  <th className="px-4 py-3.5">Max FOIR (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6F1FD]">
                {loanProducts.map((prod) => (
                  <tr key={prod.slug}>
                    <td className="px-4 py-3.5 font-bold text-[#0F2942]">
                      {t.loanNames[prod.slug]}
                    </td>
                    <td className="px-4 py-3.5">
                      <input
                        type="number"
                        step="0.05"
                        value={prod.minRate}
                        onChange={(e) =>
                          updateLoanProduct(prod.slug, { minRate: Number(e.target.value) })
                        }
                        aria-label={`${prod.name} min rate`}
                        className="w-24 rounded-lg border border-[#BAE6FD] bg-[#F8FBFF] px-3 py-1.5 text-[#0F2942]"
                      />
                    </td>
                    <td className="px-4 py-3.5">
                      <input
                        type="number"
                        step="0.05"
                        value={prod.defaultRate}
                        onChange={(e) =>
                          updateLoanProduct(prod.slug, {
                            defaultRate: Number(e.target.value),
                          })
                        }
                        aria-label={`${prod.name} default rate`}
                        className="w-24 rounded-lg border border-[#BAE6FD] bg-[#F8FBFF] px-3 py-1.5 font-bold text-[#0284C7]"
                      />
                    </td>
                    <td className="px-4 py-3.5">
                      <input
                        type="number"
                        step="0.05"
                        value={prod.maxRate}
                        onChange={(e) =>
                          updateLoanProduct(prod.slug, { maxRate: Number(e.target.value) })
                        }
                        aria-label={`${prod.name} max rate`}
                        className="w-24 rounded-lg border border-[#BAE6FD] bg-[#F8FBFF] px-3 py-1.5 text-[#0F2942]"
                      />
                    </td>
                    <td className="px-4 py-3.5">
                      <input
                        type="number"
                        min={20}
                        max={80}
                        value={Math.round(prod.maxFoir * 100)}
                        onChange={(e) =>
                          updateLoanProduct(prod.slug, {
                            maxFoir: Math.max(0.2, Math.min(0.8, Number(e.target.value) / 100)),
                          })
                        }
                        aria-label={`${prod.name} max FOIR`}
                        className="w-24 rounded-lg border border-[#BAE6FD] bg-[#F8FBFF] px-3 py-1.5 font-bold text-[#0369A1]"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-xs">
            <h2 className="text-lg font-bold text-[#0F2942]">
              Employee Onboarding Requests ({joinRequests.length})
            </h2>
            <div className="mt-5 space-y-3.5">
              {joinRequests.map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-[#DCEBFA] bg-[#F8FBFF] p-4 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#0F2942]">{req.fullName}</p>
                      <p className="text-[#47637E]">
                        {req.mobile} • {req.email} • {req.city}
                      </p>
                      <p className="mt-1 text-[#33516E]">
                        {req.qualification} ({req.experienceYears} yrs) • Prev:{" "}
                        {req.lastOrganization}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#BAE6FD] bg-white px-3 py-1 font-semibold uppercase text-[#0369A1]">
                      {req.status}
                    </span>
                  </div>
                  <div className="mt-3.5 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => updateJoinRequestStatus(req.id, "approved")}
                      className="rounded-lg bg-[#0284C7] px-3.5 py-1.5 font-bold text-white hover:bg-[#0369A1]"
                    >
                      Approve Agent
                    </button>
                    <button
                      type="button"
                      onClick={() => updateJoinRequestStatus(req.id, "rejected")}
                      className="rounded-lg border border-rose-200 bg-white px-3.5 py-1.5 font-semibold text-rose-700 hover:bg-rose-50"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#DCEBFA] bg-white p-7 shadow-xs">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-[#0284C7]" />
              <h2 className="text-lg font-bold text-[#0F2942]">
                Employee & System Audit Trail ({auditLogs.length})
              </h2>
            </div>
            <div className="mt-5 max-h-80 space-y-3 overflow-y-auto pr-1">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-xl border border-[#DCEBFA] bg-[#F8FBFF] p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#0284C7]">{log.action}</span>
                    <span className="text-[11px] text-[#47637E]">
                      {new Date(log.timestamp).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="mt-1 text-[#0F2942]">{log.details}</p>
                  <p className="mt-0.5 text-[11px] text-[#47637E]">
                    Actor: {log.actorName} ({log.actorRole}) • Ref: {log.targetRef}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
