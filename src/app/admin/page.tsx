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
  UploadCloud,
  Users,
} from "lucide-react";
import { PortalShell } from "@/components/PortalShell";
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
      <div className="bg-[#F6F8FA] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-md rounded-2xl border border-[#0F2942]/[0.08] bg-white p-8 text-center shadow-[0_8px_24px_rgba(15,41,66,0.05)]">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF6FC] text-[#0284C7]">
            <Lock className="h-5 w-5" strokeWidth={1.5} />
          </div>
          <h1 className="mt-4 text-[22px] font-semibold tracking-[-0.015em] text-[#0F2942]">
            {t.nav.adminConsole}
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-[#5C738A]">
            {t.portals.adminSub}
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => loginAsRole("admin")}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0284C7] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
            >
              <span>Open Admin Console</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <Link
              href="/login?role=admin"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-[#0F2942]/[0.12] bg-white px-5 text-[14px] font-medium text-[#334E68] transition-colors duration-150 hover:bg-[#F5F8FC]"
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
    setPostSuccess("Published and synced to homepage Social Feed (#social)");
  };

  return (
    <PortalShell
      roleLabel="Admin Control Plane"
      userName={currentUser.name}
      userMeta={currentUser.email}
      pageTitle={t.portals.adminTitle}
      pageSubtitle={t.portals.adminSub}
      primaryNav={[
        {
          id: "meta-sync",
          label: "Social feed sync",
          href: "#meta-sync",
          icon: <RefreshCw className="h-4 w-4" strokeWidth={1.5} />,
          active: true,
          count: socialPosts.length,
        },
        {
          id: "rates",
          label: "Rate & FOIR rules",
          href: "#rate-rules",
          icon: <Settings className="h-4 w-4" strokeWidth={1.5} />,
          count: loanProducts.length,
        },
        {
          id: "onboarding",
          label: "Onboarding queue",
          href: "#onboarding-queue",
          icon: <Users className="h-4 w-4" strokeWidth={1.5} />,
          count: joinRequests.length,
        },
        {
          id: "audit",
          label: "System audit trail",
          href: "#audit-trail",
          icon: <Activity className="h-4 w-4" strokeWidth={1.5} />,
          count: auditLogs.length,
        },
      ]}
      headerActions={
        <>
          <Link
            href="/agent"
            className="inline-flex h-9 items-center rounded-lg border border-[#0F2942]/[0.12] bg-white px-3.5 text-[13px] font-medium text-[#0F2942] transition-colors duration-150 hover:bg-[#F5F8FC]"
          >
            Open Agent CRM
          </Link>
          <button
            type="button"
            onClick={resetDemoState}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50/70 px-3.5 text-[13px] font-medium text-rose-700 transition-colors duration-150 hover:bg-rose-100"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Restore default data</span>
          </button>
        </>
      }
    >
      {/* Meta Social Feed Sync */}
      <section
        id="meta-sync"
        className="grid grid-cols-1 gap-6 rounded-xl border border-[#0F2942]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(15,41,66,0.04)] lg:grid-cols-12"
      >
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center gap-3">
            <RefreshCw className="h-[18px] w-[18px] text-[#0284C7]" strokeWidth={1.5} />
            <div>
              <h2 className="text-[16px] font-semibold text-[#0F2942]">
                Instagram & Facebook auto-sync
              </h2>
              <p className="text-[12px] text-[#5C738A]">
                Publish updates directly to the homepage social section
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-3.5 text-[12px] text-[#334E68]">
            <p className="font-medium text-[#0F2942]">Meta Graph webhook endpoint</p>
            <p className="mt-1 font-mono text-[11px] text-[#0284C7]">
              POST /api/webhooks/meta (X-Hub-Signature-256)
            </p>
          </div>

          <form onSubmit={handlePublishPost} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {(["instagram", "facebook"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`flex h-9 items-center justify-center gap-2 rounded-lg border text-[13px] font-medium capitalize transition-colors duration-150 ${
                    platform === p
                      ? "border-[#0284C7] bg-[#0284C7] text-white"
                      : "border-[#0F2942]/[0.1] bg-[#FAFBFD] text-[#334E68] hover:bg-[#F5F8FC]"
                  }`}
                >
                  {p === "instagram" ? (
                    <Instagram className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Facebook className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  <span>{p}</span>
                </button>
              ))}
            </div>

            <input
              type="text"
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              placeholder="Post headline (e.g. Festive Car Loan @ 8.75%)"
              aria-label="Social post title"
              className="h-10 w-full rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3.5 text-[14px] text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
            />
            <textarea
              rows={3}
              value={postCaption}
              onChange={(e) => setPostCaption(e.target.value)}
              placeholder="Write Instagram or Facebook caption"
              aria-label="Social post caption"
              className="w-full rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3.5 py-2.5 text-[14px] text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
            />

            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={postTag}
                onChange={(e) => setPostTag(e.target.value)}
                placeholder="Tag (e.g. Car Loan)"
                aria-label="Post category tag"
                className="h-9 rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3 text-[12px] text-[#0F2942] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
              <label className="flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#0F2942]/20 bg-[#FAFBFD] px-3 text-[12px] font-medium text-[#0369A1] transition-colors duration-150 hover:border-[#0284C7]">
                <UploadCloud className="h-4 w-4 text-[#0284C7]" strokeWidth={1.5} />
                <span>{postImageUrl ? "Image ready" : "Upload image"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImagePick}
                  className="sr-only"
                />
              </label>
            </div>

            {postError && <p className="text-[12px] text-rose-700">{postError}</p>}
            {postSuccess && (
              <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#0284C7]">
                <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                <span>{postSuccess}</span>
              </p>
            )}

            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-[#0284C7] px-4 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#0369A1] active:scale-[0.98]"
            >
              Publish post & sync feed
            </button>
          </form>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-[#0F2942]">
              Synced feed items ({socialPosts.length})
            </h3>
            <Link href="/#social" className="text-[12px] font-medium text-[#0284C7] hover:underline">
              View on homepage
            </Link>
          </div>
          <div className="space-y-2.5">
            {socialPosts.map((post) => (
              <div
                key={post.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-[#0F2942]/[0.09] bg-white px-2 py-0.5 text-[11px] font-medium capitalize text-[#0F2942]">
                      {post.platform}
                    </span>
                    <span className="font-mono text-[11px] text-[#5C738A]">
                      {post.externalId}
                    </span>
                  </div>
                  <p className="mt-1.5 truncate text-[14px] font-medium text-[#0F2942]">
                    {post.title}
                  </p>
                  <p className="truncate text-[12px] text-[#5C738A]">{post.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSocialPostVisibility(post.id)}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-[12px] font-medium transition-colors duration-150 ${
                    post.isVisible
                      ? "border-[#0284C7]/25 bg-[#EEF6FC] text-[#0369A1]"
                      : "border-[#0F2942]/[0.1] bg-white text-[#5C738A]"
                  }`}
                >
                  {post.isVisible ? (
                    <>
                      <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Product Rate Slabs */}
      <section
        id="rate-rules"
        className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(15,41,66,0.04)]"
      >
        <div className="flex items-center gap-2.5">
          <Settings className="h-[18px] w-[18px] text-[#0284C7]" strokeWidth={1.5} />
          <div>
            <h2 className="text-[16px] font-semibold text-[#0F2942]">
              Dynamic loan product rules
            </h2>
            <p className="text-[12px] text-[#5C738A]">
              Adjust rate tiers and FOIR caps across all five verticals (updates Smart EMI live)
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
            <thead className="border-b border-[#0F2942]/[0.08] bg-[#FAFBFD] text-[12px] font-medium text-[#5C738A]">
              <tr>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Min rate (%)</th>
                <th className="px-4 py-3 font-medium">Default rate (%)</th>
                <th className="px-4 py-3 font-medium">Max rate (%)</th>
                <th className="px-4 py-3 font-medium">Max FOIR (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0F2942]/[0.06]">
              {loanProducts.map((prod) => (
                <tr key={prod.slug}>
                  <td className="px-4 py-3.5 font-medium text-[#0F2942]">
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
                      className="h-9 w-24 rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3 font-mono text-[#0F2942] tabular-nums"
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
                      className="h-9 w-24 rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3 font-mono font-semibold text-[#0284C7] tabular-nums"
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
                      className="h-9 w-24 rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3 font-mono text-[#0F2942] tabular-nums"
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
                      className="h-9 w-24 rounded-lg border border-[#0F2942]/[0.12] bg-[#FAFBFD] px-3 font-mono font-medium text-[#0F2942] tabular-nums"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Onboarding Requests & Audit Log */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section
          id="onboarding-queue"
          className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(15,41,66,0.04)]"
        >
          <h2 className="text-[16px] font-semibold text-[#0F2942]">
            Employee onboarding requests ({joinRequests.length})
          </h2>
          <div className="mt-4 space-y-3">
            {joinRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-4 text-[12px]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[14px] font-medium text-[#0F2942]">{req.fullName}</p>
                    <p className="text-[#5C738A] tabular-nums">
                      {req.mobile} • {req.email} • {req.city}
                    </p>
                    <p className="mt-1 text-[#334E68]">
                      {req.qualification} ({req.experienceYears} yrs) • Prev:{" "}
                      {req.lastOrganization}
                    </p>
                  </div>
                  <span className="rounded-md border border-[#0F2942]/[0.1] bg-white px-2.5 py-0.5 font-medium capitalize text-[#0369A1]">
                    {req.status}
                  </span>
                </div>
                <div className="mt-3.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => updateJoinRequestStatus(req.id, "approved")}
                    className="inline-flex h-8 items-center rounded-lg bg-[#0284C7] px-3.5 font-medium text-white transition-colors duration-150 hover:bg-[#0369A1]"
                  >
                    Approve agent
                  </button>
                  <button
                    type="button"
                    onClick={() => updateJoinRequestStatus(req.id, "rejected")}
                    className="inline-flex h-8 items-center rounded-lg border border-rose-200 bg-white px-3.5 font-medium text-rose-700 transition-colors duration-150 hover:bg-rose-50"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="audit-trail"
          className="rounded-xl border border-[#0F2942]/[0.08] bg-white p-6 shadow-[0_1px_2px_rgba(15,41,66,0.04)]"
        >
          <div className="flex items-center gap-2">
            <Activity className="h-[18px] w-[18px] text-[#0284C7]" strokeWidth={1.5} />
            <h2 className="text-[16px] font-semibold text-[#0F2942]">
              Employee & system audit trail ({auditLogs.length})
            </h2>
          </div>
          <div className="mt-4 max-h-80 space-y-2.5 overflow-y-auto pr-1">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-[#0F2942]/[0.08] bg-[#FAFBFD] p-3.5 text-[12px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#0284C7]">
                    {log.action}
                  </span>
                  <span className="font-mono text-[11px] text-[#5C738A] tabular-nums">
                    {new Date(log.timestamp).toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[#0F2942]">{log.details}</p>
                <p className="mt-0.5 text-[11px] text-[#5C738A]">
                  Actor: {log.actorName} ({log.actorRole}) • Ref: {log.targetRef}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PortalShell>
  );
}
