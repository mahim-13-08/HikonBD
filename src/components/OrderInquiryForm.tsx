"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Minus,
  Plus,
  Send,
  Info,
} from "lucide-react";
import {
  TV_PRODUCTS,
  TvProduct,
  buildOrderWhatsAppMessage,
} from "@/data/products";
import { buildWhatsAppUrl, formatBDT, siteConfig } from "@/data/siteConfig";

interface OrderInquiryFormProps {
  initialProduct?: TvProduct;
  onSuccessClose?: () => void;
  onSubmitted?: () => void;
  compact?: boolean;
}

export function OrderInquiryForm({
  initialProduct,
  onSuccessClose,
  onSubmitted,
  compact = false,
}: OrderInquiryFormProps) {
  const defaultProduct = initialProduct || TV_PRODUCTS[0];
  const [selectedSlug, setSelectedSlug] = useState(defaultProduct.slug);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedProduct = useMemo(
    () => TV_PRODUCTS.find((p) => p.slug === selectedSlug) || TV_PRODUCTS[0],
    [selectedSlug]
  );

  const estimatedTotal = selectedProduct.priceBdt * quantity;

  const whatsappMessage = useMemo(
    () =>
      buildOrderWhatsAppMessage({
        productName: selectedProduct.name,
        priceBdt: selectedProduct.priceBdt,
        priceConfirmationPending: selectedProduct.priceConfirmationPending,
        quantity,
        customerName: customerName.trim() || undefined,
        phone: phone.trim() || undefined,
        deliveryAddress: deliveryAddress.trim() || undefined,
        message: message.trim() || undefined,
      }),
    [
      selectedProduct,
      quantity,
      customerName,
      phone,
      deliveryAddress,
      message,
    ]
  );

  const whatsappTarget = useMemo(
    () => buildWhatsAppUrl(whatsappMessage),
    [whatsappMessage]
  );

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!customerName.trim()) {
      nextErrors.customerName = "Please enter your full name.";
    }
    if (!phone.trim() || phone.trim().length < 6) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }
    if (!deliveryAddress.trim()) {
      nextErrors.deliveryAddress = "Please enter your delivery address.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refCode = `HK-${Date.now().toString().slice(-6)}`;
    setSubmittedRef(refCode);
    onSubmitted?.();
    if (typeof window !== "undefined") {
      window.open(whatsappTarget.url, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  if (submittedRef) {
    return (
      <div className="space-y-6 py-2">
        <div className="rounded-xl border border-[#078B43]/25 bg-[#078B43]/[0.04] p-5">
          <div className="flex items-start gap-3.5">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#078B43]" />
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#078B43]">
                Order Inquiry Prepared · {submittedRef}
              </p>
              <h3 className="text-lg font-semibold text-[#202124]">
                Thank you, {customerName.trim()}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-600">
                Your order for{" "}
                <span className="font-medium text-[#202124]">
                  {quantity} × {selectedProduct.name}
                </span>{" "}
                ({formatBDT(estimatedTotal)}) has been directed to HIKON
                WhatsApp ({siteConfig.contact.whatsappDisplay}). If WhatsApp did
                not open automatically, use the button below.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-[#F5F5F5] p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Generated Inquiry Message
            </span>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-[#202124] shadow-xs ring-1 ring-neutral-200 transition hover:bg-neutral-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#078B43]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-neutral-700">
            {whatsappMessage}
          </pre>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappTarget.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#078B43] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#067538]"
          >
            <MessageCircle className="h-4 w-4" />
            Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-medium text-[#202124] transition hover:bg-neutral-50"
          >
            Edit Inquiry
          </button>
          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="inline-flex items-center justify-center rounded-lg px-4 py-3 text-sm font-medium text-neutral-600 transition hover:bg-neutral-100"
            >
              Done
            </button>
          )}
        </div>

        {!whatsappTarget.hasConfiguredNumber && (
          <p className="text-xs text-neutral-500">
            Note: {siteConfig.contact.whatsappPlaceholder}. Opening WhatsApp
            will pre-fill your order message so you can select the HIKON
            contact once added.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Selected Model Card */}
      <div className="rounded-xl border border-neutral-200 bg-[#F5F5F5]/70 p-4">
        <label
          htmlFor={compact ? "drawer-tv-model" : "page-tv-model"}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-neutral-500"
        >
          Selected TV Model
        </label>
        <select
          id={compact ? "drawer-tv-model" : "page-tv-model"}
          value={selectedSlug}
          onChange={(e) => setSelectedSlug(e.target.value)}
          className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base font-medium text-[#202124] outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
        >
          {TV_PRODUCTS.map((product) => (
            <option key={product.id} value={product.slug}>
              {product.name} - {formatBDT(product.priceBdt)}
              {product.priceConfirmationPending ? " (Price TBC)" : ""}
            </option>
          ))}
        </select>

        {selectedProduct.priceConfirmationPending && (
          <div className="mt-2.5 flex items-start gap-2 rounded-lg bg-amber-50/90 px-3 py-2 text-xs text-amber-900 ring-1 ring-amber-200/80">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
            <span>
              Listed price for this model is preliminary and will be confirmed
              by our team upon inquiry.
            </span>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 pt-3.5">
          <div>
            <span className="block text-xs text-neutral-500">Quantity</span>
            <div className="mt-1 inline-flex items-center rounded-lg border border-neutral-300 bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-11 w-11 items-center justify-center text-neutral-600 transition hover:text-[#202124] disabled:opacity-40 sm:h-9 sm:w-9"
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              </button>
              <span className="min-w-9 text-center text-sm font-semibold tabular-nums text-[#202124]">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="inline-flex h-11 w-11 items-center justify-center text-neutral-600 transition hover:text-[#202124] sm:h-9 sm:w-9"
              >
                <Plus className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              </button>
            </div>
          </div>

          <div className="text-right">
            <span className="block text-xs text-neutral-500">
              Estimated Total
            </span>
            <span className="text-xl font-bold tracking-tight tabular-nums text-[#202124]">
              {formatBDT(estimatedTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* Customer Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={compact ? "drawer-name" : "page-name"}
            className="mb-1.5 block text-sm font-medium text-[#202124]"
          >
            Full Name <span className="text-[#E3182B]">*</span>
          </label>
          <input
            id={compact ? "drawer-name" : "page-name"}
            type="text"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              if (errors.customerName)
                setErrors((prev) => ({ ...prev, customerName: "" }));
            }}
            placeholder="e.g. Tanvir Ahmed"
            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-[#202124] placeholder:text-neutral-400 outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs text-[#E3182B]">{errors.customerName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={compact ? "drawer-phone" : "page-phone"}
            className="mb-1.5 block text-sm font-medium text-[#202124]"
          >
            Phone Number <span className="text-[#E3182B]">*</span>
          </label>
          <input
            id={compact ? "drawer-phone" : "page-phone"}
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
            }}
            placeholder="01XXX-XXXXXX"
            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-[#202124] placeholder:text-neutral-400 outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#E3182B]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? "drawer-address" : "page-address"}
          className="mb-1.5 block text-sm font-medium text-[#202124]"
        >
          Delivery Address <span className="text-[#E3182B]">*</span>
        </label>
        <input
          id={compact ? "drawer-address" : "page-address"}
          type="text"
          value={deliveryAddress}
          onChange={(e) => {
            setDeliveryAddress(e.target.value);
            if (errors.deliveryAddress)
              setErrors((prev) => ({ ...prev, deliveryAddress: "" }));
          }}
          placeholder="House, Road, Area, City / District"
          className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-[#202124] placeholder:text-neutral-400 outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
        />
        {errors.deliveryAddress && (
          <p className="mt-1 text-xs text-[#E3182B]">
            {errors.deliveryAddress}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={compact ? "drawer-message" : "page-message"}
          className="mb-1.5 block text-sm font-medium text-[#202124]"
        >
          Additional Message{" "}
          <span className="font-normal text-neutral-400">(Optional)</span>
        </label>
        <textarea
          id={compact ? "drawer-message" : "page-message"}
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Preferred delivery time, wall-mount inquiry, or questions..."
          className="w-full resize-none rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-[#202124] placeholder:text-neutral-400 outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
        />
      </div>

      <div className="space-y-2.5 pt-1">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E3182B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#C61324] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3182B]"
        >
          <Send className="h-4 w-4" />
          Order via WhatsApp ({siteConfig.contact.whatsappDisplay})
        </button>

        <a
          href={whatsappTarget.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-[#202124] transition hover:border-[#078B43]/50 hover:bg-[#078B43]/[0.04] hover:text-[#078B43]"
        >
          <MessageCircle className="h-4 w-4 text-[#078B43]" />
          Quick WhatsApp Inquiry
        </a>
        <p className="text-center text-xs text-neutral-500">
          All orders are sent directly to HIKON WhatsApp ({siteConfig.contact.whatsappDisplay}).
        </p>
      </div>
    </form>
  );
}
