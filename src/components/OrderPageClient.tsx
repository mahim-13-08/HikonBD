"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { getProductBySlug } from "@/data/products";
import { OrderInquiryForm } from "./OrderInquiryForm";

export function OrderPageClient() {
  const searchParams = useSearchParams();
  const modelSlug = searchParams.get("model") || "";
  const initialProduct = getProductBySlug(modelSlug);

  return (
    <OrderInquiryForm
      key={initialProduct?.slug || "default"}
      initialProduct={initialProduct}
    />
  );
}
