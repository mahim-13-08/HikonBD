import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { OrderPageClient } from "@/components/OrderPageClient";

export const metadata: Metadata = {
  title: "Order Inquiry",
  description:
    "Place a direct television order or product inquiry with HIKON in Bangladesh. No online payment required.",
};

const ORDER_STEPS = [
  {
    icon: CheckCircle2,
    title: "1. Select Your Model",
    description:
      "Choose your preferred HIKON screen size and series, then share your delivery details.",
  },
  {
    icon: MessageCircle,
    title: "2. Direct Confirmation",
    description:
      "Send the auto-formatted inquiry directly via WhatsApp or submit the form for team follow-up.",
  },
  {
    icon: Truck,
    title: "3. Delivery & Handover",
    description:
      "Our team coordinates availability, final confirmation, and delivery directly with you.",
  },
];

export default function OrderPage() {
  return (
    <div className="bg-white">
      <div className="border-b border-neutral-200/80 bg-[#F5F5F5]/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
            Direct Ordering
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
            Place an Order Inquiry
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Select your HIKON Smart LED television and submit your inquiry
            directly. You can also send your order summary straight to WhatsApp.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Form Column */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
            <Suspense
              fallback={
                <div className="py-10 text-center text-sm text-neutral-500">
                  Loading order inquiry form...
                </div>
              }
            >
              <OrderPageClient />
            </Suspense>
          </div>

          {/* Info Column */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-[#F5F5F5]/60 p-6 sm:p-8">
              <div className="inline-flex rounded-xl border border-neutral-200 bg-white p-2.5">
                <Image
                  src={siteConfig.logo.src}
                  alt={siteConfig.logo.alt}
                  width={56}
                  height={51}
                  className="h-10 w-auto object-contain"
                />
              </div>

              <h2 className="mt-5 text-lg font-bold tracking-tight text-[#202124]">
                Simple, Transparent Ordering
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                HIKON prioritizes personal, verified order confirmation rather
                than complicated online checkout flows.
              </p>

              <div className="mt-6 space-y-5">
                {ORDER_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="flex items-start gap-3.5">
                      <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#E3182B] ring-1 ring-neutral-200">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#202124]">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#078B43]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#202124]">
                    Need help choosing a size?
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                    Compare all 24&quot;, 32&quot;, and 43&quot; models side by
                    side in our catalog or reach out via our contact page.
                  </p>
                  <div className="mt-3 flex gap-4 text-xs font-semibold">
                    <Link href="/tvs" className="text-[#E3182B] hover:underline">
                      Browse All TVs →
                    </Link>
                    <Link
                      href="/contact"
                      className="text-[#202124] hover:underline"
                    >
                      Contact Us →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
