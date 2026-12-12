import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "All TVs",
  description:
    'Browse the complete lineup of HIKON 24", 32", and 43" LED Smart D/G, FL, and Google televisions with transparent BDT pricing.',
};

export default function AllTvsPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-neutral-200/80 bg-[#F5F5F5]/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
            Product Catalog
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
            All HIKON Televisions
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Filter by screen size, design type, or price in BDT to find the
            right LED Smart television for your space.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-neutral-200 bg-[#F5F5F5] p-10 text-center text-sm text-neutral-500">
              Loading HIKON television catalog...
            </div>
          }
        >
          <CatalogBrowser />
        </Suspense>
      </div>
    </div>
  );
}
