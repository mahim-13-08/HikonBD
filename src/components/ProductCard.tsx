"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TvProduct } from "@/data/products";
import { formatBDT } from "@/data/siteConfig";
import { useInquiry } from "@/context/InquiryContext";

interface ProductCardProps {
  product: TvProduct;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { openInquiry } = useInquiry();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white transition duration-300 hover:border-neutral-300 hover:shadow-lg">
      {/* Studio Image Container */}
      <Link
        href={`/tvs/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5]"
      >
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          width={800}
          height={600}
          priority={priority}
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold tracking-tight text-[#202124] shadow-2xs ring-1 ring-neutral-200/70 backdrop-blur-xs">
          {product.screenSize}
        </span>
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-neutral-500">
            {product.tvType}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#078B43]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#078B43]" />
            Available
          </span>
        </div>

        <Link href={`/tvs/${product.slug}`} className="mt-2 block">
          <h3 className="text-lg font-semibold tracking-tight text-[#202124] transition group-hover:text-[#E3182B]">
            {product.name}
          </h3>
        </Link>

        {/* Verified Feature Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.highlights.map((label) => (
            <span
              key={label}
              className="rounded-md bg-[#F5F5F5] px-2.5 py-1 text-xs font-medium text-neutral-600"
            >
              {label}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between border-t border-neutral-100 pt-4">
            <div>
              <span className="text-xl font-bold tracking-tight tabular-nums text-[#202124]">
                {formatBDT(product.priceBdt)}
                {product.priceConfirmationPending ? "*" : ""}
              </span>
              {product.priceConfirmationPending && (
                <span className="ml-2 text-[11px] font-medium text-amber-700">
                  Price TBC
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href={`/tvs/${product.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#202124] transition hover:border-neutral-400 hover:bg-[#F5F5F5]"
            >
              View Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => openInquiry(product)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E3182B] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#C61324] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3182B]"
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
