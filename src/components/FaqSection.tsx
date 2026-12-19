"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function FaqSection() {
  const { ext } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="border-t border-[#111827]/[0.08] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#24427A]">
              {ext.faq.eyebrow}
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#111827] sm:text-[36px]">
              {ext.faq.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#374151]">
              {ext.faq.subtitle}
            </p>
          </div>

          <div className="divide-y divide-[#111827]/[0.08] rounded-2xl border border-[#111827]/[0.08] bg-[#F8F9FB] lg:col-span-7">
            {ext.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="px-5 sm:px-7">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-medium text-[#111827] transition-colors duration-150 hover:text-[#24427A]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#24427A]" : ""
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-6 text-[14px] leading-relaxed text-[#374151]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
