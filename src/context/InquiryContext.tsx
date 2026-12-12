"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { TV_PRODUCTS, TvProduct } from "@/data/products";

interface InquiryContextValue {
  isOpen: boolean;
  selectedProduct: TvProduct;
  openInquiry: (product?: TvProduct) => void;
  closeInquiry: () => void;
  setSelectedProduct: (product: TvProduct) => void;
}

const InquiryContext = createContext<InquiryContextValue | undefined>(undefined);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<TvProduct>(
    TV_PRODUCTS[4] || TV_PRODUCTS[0]
  );

  const openInquiry = useCallback((product?: TvProduct) => {
    if (product) {
      setSelectedProduct(product);
    }
    setIsOpen(true);
  }, []);

  const closeInquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <InquiryContext.Provider
      value={{
        isOpen,
        selectedProduct,
        openInquiry,
        closeInquiry,
        setSelectedProduct,
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error("useInquiry must be used within an InquiryProvider");
  }
  return ctx;
}
