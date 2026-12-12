"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useInquiry } from "@/context/InquiryContext";
import { OrderInquiryForm } from "./OrderInquiryForm";

export function OrderInquiryDrawer() {
  const { isOpen, selectedProduct, closeInquiry } = useInquiry();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeInquiry();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeInquiry]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#202124]/45 backdrop-blur-[2px] transition-opacity"
        onClick={closeInquiry}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-[92dvh] w-full flex-col rounded-t-2xl bg-white shadow-2xl sm:h-full sm:max-w-lg sm:rounded-none">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E3182B]">
              HIKON Direct Order
            </p>
            <h2
              id="order-drawer-title"
              className="text-lg font-semibold tracking-tight text-[#202124]"
            >
              Order & Product Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={closeInquiry}
            aria-label="Close order inquiry panel"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-neutral-500 transition hover:bg-neutral-100 hover:text-[#202124]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-5 py-5 pb-8 sm:px-6 sm:py-6"
        >
          <OrderInquiryForm
            key={selectedProduct.slug}
            initialProduct={selectedProduct}
            onSuccessClose={closeInquiry}
            onSubmitted={() => {
              scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
            }}
            compact
          />
        </div>
      </div>
    </div>
  );
}
