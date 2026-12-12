"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  MessageCircle,
  PhoneCall,
  ShoppingBag,
} from "lucide-react";
import { TvProduct, buildOrderWhatsAppMessage } from "@/data/products";
import { buildWhatsAppUrl, formatBDT } from "@/data/siteConfig";
import { useInquiry } from "@/context/InquiryContext";

interface ProductDetailClientProps {
  product: TvProduct;
}

const VERIFIED_SPEC_LABELS: Array<{
  key: keyof TvProduct["verifiedSpecs"];
  label: string;
}> = [
  { key: "resolution", label: "Display Resolution" },
  { key: "panelTechnology", label: "Panel Technology" },
  { key: "refreshRate", label: "Refresh Rate" },
  { key: "operatingSystem", label: "Smart Platform / OS" },
  { key: "memoryStorage", label: "Memory & Storage" },
  { key: "connectivity", label: "Connectivity" },
  { key: "audio", label: "Audio Output" },
  { key: "warranty", label: "Warranty Coverage" },
];

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const { openInquiry } = useInquiry();

  const activeImage = product.images[activeImageIdx] || product.images[0];

  const quickWhatsApp = buildWhatsAppUrl(
    buildOrderWhatsAppMessage({
      productName: product.name,
      priceBdt: product.priceBdt,
      priceConfirmationPending: product.priceConfirmationPending,
      quantity: 1,
    })
  );

  const populatedVerifiedSpecs = VERIFIED_SPEC_LABELS.filter(
    ({ key }) => Boolean(product.verifiedSpecs[key]?.trim())
  );

  return (
    <div className="space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
        <Link
          href="/tvs"
          className="inline-flex items-center gap-1.5 font-medium text-[#202124] transition hover:text-[#E3182B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All TVs
        </Link>
        <span>/</span>
        <span>{product.screenSize}</span>
        <span>/</span>
        <span className="truncate font-medium text-neutral-700">
          {product.name}
        </span>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Image Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-[#F5F5F5]">
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={1200}
              height={900}
              priority
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {product.images.map((image, idx) => {
              const isSelected = idx === activeImageIdx;
              return (
                <button
                  key={image.src + image.label}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`group overflow-hidden rounded-xl border bg-[#F5F5F5] text-left transition ${
                    isSelected
                      ? "border-[#E3182B] ring-2 ring-[#E3182B]/15"
                      : "border-neutral-200 hover:border-neutral-400"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={400}
                    height={300}
                    className="aspect-[4/3] w-full object-cover object-center transition group-hover:scale-[1.02]"
                  />
                  <span className="block border-t border-neutral-200/80 bg-white px-2.5 py-1.5 text-[11px] font-medium text-neutral-700">
                    {image.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Product Info & Actions */}
        <div className="flex flex-col lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-semibold text-[#202124]">
              {product.screenSize} Screen
            </span>
            <span className="rounded-full bg-[#F5F5F5] px-3 py-1 text-xs font-semibold text-neutral-600">
              {product.tvType}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#078B43]/10 px-3 py-1 text-xs font-semibold text-[#078B43]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {product.availability}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-5 border-y border-neutral-200/80 py-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Price (BDT)
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="text-3xl font-bold tracking-tight tabular-nums text-[#202124]">
                {formatBDT(product.priceBdt)}
                {product.priceConfirmationPending ? "*" : ""}
              </span>
              {product.priceConfirmationPending && (
                <span className="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                  Price Confirmation Pending
                </span>
              )}
            </div>
            {product.priceConfirmationPending && (
              <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-amber-800">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                This model&apos;s final pricing is pending confirmation. Please
                submit an order inquiry or contact HIKON for the latest price.
              </p>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {product.shortDescription}
          </p>

          {/* Verified Highlights */}
          <div className="mt-5 flex flex-wrap gap-2">
            {product.highlights.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-[#202124]"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={() => openInquiry(product)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E3182B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#C61324] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3182B]"
            >
              <ShoppingBag className="h-4 w-4" />
              Order Now
            </button>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                href={`/contact?model=${encodeURIComponent(product.name)}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-[#202124] transition hover:bg-[#F5F5F5]"
              >
                <PhoneCall className="h-4 w-4 text-neutral-600" />
                Contact for More Info
              </Link>
              <a
                href={quickWhatsApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-[#202124] transition hover:border-[#078B43]/50 hover:bg-[#078B43]/[0.04] hover:text-[#078B43]"
              >
                <MessageCircle className="h-4 w-4 text-[#078B43]" />
                WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Specifications Section */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-2 border-b border-neutral-200 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
              Product Overview
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-[#202124]">
              Verified Specifications
            </h2>
          </div>
          <p className="text-xs text-neutral-500">
            Only confirmed model details are listed below.
          </p>
        </div>

        <dl className="mt-4 divide-y divide-neutral-100">
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-neutral-500">Model Name</dt>
            <dd className="text-sm font-semibold text-[#202124] sm:col-span-2">
              {product.name}
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-neutral-500">
              Screen Size
            </dt>
            <dd className="text-sm font-medium text-[#202124] sm:col-span-2">
              {product.screenSize} ({product.screenInches}-inch class)
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-neutral-500">
              Category / Series
            </dt>
            <dd className="text-sm font-medium text-[#202124] sm:col-span-2">
              LED Smart Television · {product.tvType}
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-neutral-500">
              Design Style
            </dt>
            <dd className="text-sm font-medium text-[#202124] sm:col-span-2">
              {product.isFrameless ? "Frameless Bezel Design" : "Digital Slim Bezel"}
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-neutral-500">
              Voice Control
            </dt>
            <dd className="text-sm font-medium text-[#202124] sm:col-span-2">
              {product.hasVoiceControl ? "Voice Control Supported" : "Standard Remote Control"}
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-neutral-500">
              Availability
            </dt>
            <dd className="text-sm font-medium text-[#078B43] sm:col-span-2">
              {product.availability}
            </dd>
          </div>

          {populatedVerifiedSpecs.map(({ key, label }) => (
            <div
              key={key}
              className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="text-sm font-medium text-neutral-500">{label}</dt>
              <dd className="text-sm font-medium text-[#202124] sm:col-span-2">
                {product.verifiedSpecs[key]}
              </dd>
            </div>
          ))}
        </dl>

        {populatedVerifiedSpecs.length === 0 && (
          <div className="mt-4 rounded-xl bg-[#F5F5F5] px-4 py-3 text-xs leading-relaxed text-neutral-600">
            Additional hardware details (such as display resolution, panel
            specifications, ports, and warranty terms) are shared directly by
            our team upon inquiry to ensure you receive accurate model-specific
            information.
          </div>
        )}
      </section>

      {/* Sticky Mobile Bottom Order Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-white/95 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-neutral-500">
              {product.name}
            </p>
            <p className="text-lg font-bold tracking-tight tabular-nums text-[#202124]">
              {formatBDT(product.priceBdt)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openInquiry(product)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#E3182B] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition active:scale-[0.99]"
          >
            <ShoppingBag className="h-4 w-4" />
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}
