"use client";

import React, { useEffect, useState } from "react";
import { Accessibility, Check, RotateCcw, Type, X } from "lucide-react";
import {
  SUPPORTED_LANGUAGES,
  useLanguage,
  type SupportedLang,
} from "@/lib/i18n";

type TextScale = "normal" | "large" | "xlarge";

interface AccessibilityPrefs {
  textScale: TextScale;
  highContrast: boolean;
  readableSpacing: boolean;
}

const A11Y_STORAGE_KEY = "tmdf_a11y_prefs_v1";

const DEFAULT_PREFS: AccessibilityPrefs = {
  textScale: "normal",
  highContrast: false,
  readableSpacing: false,
};

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<AccessibilityPrefs>(DEFAULT_PREFS);
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(A11Y_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AccessibilityPrefs>;
        setPrefs({
          textScale: parsed.textScale ?? "normal",
          highContrast: Boolean(parsed.highContrast),
          readableSpacing: Boolean(parsed.readableSpacing),
        });
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.textScale = prefs.textScale;
    root.dataset.highContrast = prefs.highContrast ? "true" : "false";
    root.dataset.readableSpacing = prefs.readableSpacing ? "true" : "false";
    try {
      localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage access errors
    }
  }, [prefs]);

  return (
    <div className="font-regional fixed bottom-5 right-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="Accessibility and Language Preferences"
          className="mb-3 w-72 rounded-2xl border border-[#BAE6FD] bg-white p-5 shadow-2xl shadow-[#0284C7]/15"
        >
          <div className="flex items-center justify-between border-b border-[#E6F1FD] pb-3">
            <div className="flex items-center gap-2">
              <Accessibility className="h-4 w-4 text-[#0284C7]" />
              <h3 className="text-sm font-bold text-[#0F2942]">
                Accessibility Menu
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility menu"
              className="rounded-lg p-1 text-[#47637E] hover:bg-[#F0F7FF] hover:text-[#0F2942]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-4 text-xs">
            {/* Text Size */}
            <div>
              <p className="mb-2 flex items-center gap-1.5 font-semibold text-[#33516E]">
                <Type className="h-3.5 w-3.5 text-[#0284C7]" />
                <span>Text Size</span>
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "normal", label: "Normal" },
                    { id: "large", label: "Large" },
                    { id: "xlarge", label: "XL" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, textScale: item.id }))}
                    className={`rounded-lg border px-2.5 py-2 font-semibold transition-colors ${
                      prefs.textScale === item.id
                        ? "border-[#0284C7] bg-[#0284C7] text-white"
                        : "border-[#BAE6FD] bg-[#F8FBFF] text-[#0F2942] hover:bg-[#F0F7FF]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contrast & Spacing */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() =>
                  setPrefs((p) => ({ ...p, highContrast: !p.highContrast }))
                }
                className="flex w-full items-center justify-between rounded-xl border border-[#DCEBFA] bg-[#F8FBFF] px-3 py-2.5 font-semibold text-[#0F2942] hover:bg-[#F0F7FF]"
              >
                <span>Enhanced Contrast</span>
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded ${
                    prefs.highContrast
                      ? "bg-[#0284C7] text-white"
                      : "border border-[#BAE6FD] bg-white"
                  }`}
                >
                  {prefs.highContrast && <Check className="h-3 w-3" />}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setPrefs((p) => ({ ...p, readableSpacing: !p.readableSpacing }))
                }
                className="flex w-full items-center justify-between rounded-xl border border-[#DCEBFA] bg-[#F8FBFF] px-3 py-2.5 font-semibold text-[#0F2942] hover:bg-[#F0F7FF]"
              >
                <span>Extra Reading Spacing</span>
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded ${
                    prefs.readableSpacing
                      ? "bg-[#0284C7] text-white"
                      : "border border-[#BAE6FD] bg-white"
                  }`}
                >
                  {prefs.readableSpacing && <Check className="h-3 w-3" />}
                </span>
              </button>
            </div>

            {/* Language Selector in Accessibility Menu */}
            <div>
              <label
                htmlFor="a11y-lang-select"
                className="mb-1.5 block font-semibold text-[#33516E]"
              >
                Regional Language
              </label>
              <select
                id="a11y-lang-select"
                value={lang}
                onChange={(e) => setLang(e.target.value as SupportedLang)}
                className="font-regional w-full rounded-xl border border-[#BAE6FD] bg-[#F0F7FF] px-3 py-2 text-xs font-semibold text-[#0F2942] focus:border-[#0284C7] focus:outline-none"
              >
                {SUPPORTED_LANGUAGES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.nativeLabel} ({item.englishLabel})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setPrefs(DEFAULT_PREFS)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#BAE6FD] bg-white px-3 py-2 text-xs font-semibold text-[#0369A1] hover:bg-[#F0F7FF]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Preferences</span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Toggle Accessibility Menu"
        className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-2.5 text-xs font-bold text-[#0369A1] shadow-lg shadow-[#0284C7]/15 transition-all hover:bg-[#F0F7FF]"
      >
        <Accessibility className="h-4 w-4 text-[#0284C7]" />
        <span className="hidden sm:inline">Accessibility</span>
      </button>
    </div>
  );
}
