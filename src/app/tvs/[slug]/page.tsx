import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  TV_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { formatBDT } from "@/data/siteConfig";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return TV_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Television Not Found" };
  }
  return {
    title: product.name,
    description: `${product.name} (${formatBDT(product.priceBdt)}). ${product.shortDescription}`,
  };
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 3);

  return (
    <>
      <ProductDetailClient product={product} />

      {/* Related Models */}
      <section className="mt-20 border-t border-neutral-200 pt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
              Explore More
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#202124]">
              Other HIKON Televisions
            </h2>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((related) => (
            <ProductCard key={related.id} product={related} />
          ))}
        </div>
      </section>
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 sm:py-14 md:pb-14 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-neutral-200 bg-[#F5F5F5] p-12 text-center text-sm text-neutral-500">
              Loading television details...
            </div>
          }
        >
          <ProductDetailContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
