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
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#202124]/45 backdrop-blur-[2px] transition-opacity"
        onClick={closeInquiry}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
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
            className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-[#202124]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6">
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
