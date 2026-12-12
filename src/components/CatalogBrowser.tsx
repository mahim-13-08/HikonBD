"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  SCREEN_SIZES,
  ScreenSize,
  TV_PRODUCTS,
  TV_TYPES,
  TvType,
} from "@/data/products";
import { ProductCard } from "./ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc";

interface CatalogSearchInputProps {
  initialValue: string;
  onQueryChange: (val: string) => void;
}

function CatalogSearchInput({
  initialValue,
  onQueryChange,
}: CatalogSearchInputProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <div className="relative flex-1 sm:max-w-md">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => {
          const next = e.target.value;
          setValue(next);
          onQueryChange(next);
        }}
        placeholder="Search by size or series..."
        aria-label="Search televisions"
        className="w-full rounded-lg border border-neutral-300 bg-white py-2.5 pl-10 pr-4 text-base text-[#202124] placeholder:text-neutral-400 outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
      />
    </div>
  );
}

export function CatalogBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawSize = searchParams.get("size") || "all";
  const rawType = searchParams.get("type") || "all";
  const rawSort = searchParams.get("sort") || "featured";
  const urlQuery = searchParams.get("q") || "";

  const [localQuery, setLocalQuery] = useState<string | null>(null);
  const effectiveQuery = localQuery !== null ? localQuery : urlQuery;

  const selectedSize = SCREEN_SIZES.includes(rawSize as ScreenSize)
    ? rawSize
    : "all";
  const selectedType = TV_TYPES.includes(rawType as TvType) ? rawType : "all";
  const sortOrder: SortOption =
    rawSort === "price-asc" || rawSort === "price-desc" ? rawSort : "featured";

  const updateUrlParams = (next: {
    size?: string;
    type?: string;
    sort?: SortOption;
    q?: string;
  }) => {
    const params = new URLSearchParams();
    const size = next.size ?? selectedSize;
    const type = next.type ?? selectedType;
    const sort = next.sort ?? sortOrder;
    const q = next.q ?? effectiveQuery;

    if (size && size !== "all") params.set("size", size);
    if (type && type !== "all") params.set("type", type);
    if (sort && sort !== "featured") params.set("sort", sort);
    if (q.trim()) params.set("q", q.trim());

    const queryString = params.toString();
    router.replace(queryString ? `/tvs?${queryString}` : "/tvs", {
      scroll: false,
    });
  };

  const filteredProducts = useMemo(() => {
    const q = effectiveQuery.trim().toLowerCase();
    const list = TV_PRODUCTS.filter((tv) => {
      if (selectedSize !== "all" && tv.screenSize !== selectedSize) {
        return false;
      }
      if (selectedType !== "all" && tv.tvType !== selectedType) {
        return false;
      }
      if (q) {
        const matches =
          tv.name.toLowerCase().includes(q) ||
          tv.screenSize.toLowerCase().includes(q) ||
          tv.tvType.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });

    if (sortOrder === "price-asc") {
      return [...list].sort((a, b) => a.priceBdt - b.priceBdt);
    }
    if (sortOrder === "price-desc") {
      return [...list].sort((a, b) => b.priceBdt - a.priceBdt);
    }
    return list;
  }, [selectedSize, selectedType, effectiveQuery, sortOrder]);

  const hasActiveFilters =
    selectedSize !== "all" ||
    selectedType !== "all" ||
    sortOrder !== "featured" ||
    effectiveQuery.trim().length > 0;

  const handleResetAll = () => {
    setLocalQuery("");
    router.replace("/tvs", { scroll: false });
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-neutral-200 bg-[#F5F5F5]/70 p-4 sm:p-6">
        <div className="flex flex-col gap-5">
          {/* Top Row: Search + Sort */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CatalogSearchInput
              key={urlQuery}
              initialValue={urlQuery}
              onQueryChange={(val) => setLocalQuery(val)}
            />

            <div className="flex items-center gap-3">
              <label
                htmlFor="catalog-sort"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Sort
              </label>
              <select
                id="catalog-sort"
                value={sortOrder}
                onChange={(e) =>
                  updateUrlParams({ sort: e.target.value as SortOption })
                }
                className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base font-medium text-[#202124] outline-none transition focus:border-[#E3182B] sm:w-auto sm:text-sm"
              >
                <option value="featured">Default Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filter Pills Row */}
          <div className="flex flex-col gap-4 border-t border-neutral-200/80 pt-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Screen Size */}
            <div className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0">
              <span className="mr-1 shrink-0 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Size:
              </span>
              <button
                type="button"
                onClick={() => updateUrlParams({ size: "all" })}
                className={`min-h-[38px] shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedSize === "all"
                    ? "bg-[#202124] text-white"
                    : "border border-neutral-300 bg-white text-[#202124] hover:border-neutral-400"
                }`}
              >
                All
              </button>
              {SCREEN_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => updateUrlParams({ size })}
                  className={`min-h-[38px] shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selectedSize === size
                      ? "bg-[#E3182B] text-white"
                      : "border border-neutral-300 bg-white text-[#202124] hover:border-neutral-400"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {/* TV Type */}
            <div className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0">
              <span className="mr-1 shrink-0 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Type:
              </span>
              <button
                type="button"
                onClick={() => updateUrlParams({ type: "all" })}
                className={`min-h-[38px] shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedType === "all"
                    ? "bg-[#202124] text-white"
                    : "border border-neutral-300 bg-white text-[#202124] hover:border-neutral-400"
                }`}
              >
                All
              </button>
              {TV_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => updateUrlParams({ type })}
                  className={`min-h-[38px] shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selectedType === type
                      ? "bg-[#E3182B] text-white"
                      : "border border-neutral-300 bg-white text-[#202124] hover:border-neutral-400"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-neutral-600">
          Showing{" "}
          <span className="font-semibold text-[#202124]">
            {filteredProducts.length}
          </span>{" "}
          of {TV_PRODUCTS.length} television models
        </p>

        {hasActiveFilters && (
          <Link
            href="/tvs"
            onClick={() => setLocalQuery("")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-[#202124] transition hover:bg-[#F5F5F5]"
          >
            <X className="h-3.5 w-3.5" />
            Clear Filters
          </Link>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-[#F5F5F5]/50 px-6 py-16 text-center">
          <p className="text-base font-semibold text-[#202124]">
            No matching televisions found
          </p>
          <p className="mt-1.5 max-w-md text-sm text-neutral-500">
            No models match your selected size, series, or search keyword. Try
            clearing filters to view the full HIKON lineup.
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="mt-5 rounded-lg bg-[#E3182B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C61324]"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 3}
            />
          ))}
        </div>
      )}
    </div>
  );
}
