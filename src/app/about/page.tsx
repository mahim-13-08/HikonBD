import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers, Monitor, Users } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HIKON, bringing modern LED and Smart LED television entertainment solutions to customers across Bangladesh.",
};

const PILLARS = [
  {
    icon: Monitor,
    title: "Thoughtfully Selected Lineup",
    description:
      'Focused exclusively on essential screen sizes (24", 32", and 43") so customers can quickly find a model that fits their room and budget.',
  },
  {
    icon: Layers,
    title: "D/G, FL & Google Options",
    description:
      "Available across D/G, D/G Voice, FL (Frameless), and Google TV configurations to match different interior styles and viewing habits.",
  },
  {
    icon: Users,
    title: "Customer-First Approach",
    description:
      "Clear BDT pricing, straightforward inquiry ordering, and responsive direct communication without unnecessary complexity.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-neutral-200/80 bg-[#F5F5F5]/50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
                About HIKON
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl lg:text-5xl">
                Modern Television Entertainment for Everyday Homes.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                HIKON is an electronics business focused on bringing modern
                television and entertainment solutions to customers. We aim to
                make quality entertainment accessible through thoughtfully
                selected LED and Smart LED televisions.
              </p>
            </div>

            <div className="flex justify-start lg:col-span-5 lg:justify-end">
              <div className="inline-flex flex-col items-center rounded-2xl border border-neutral-200 bg-white p-8 shadow-xs">
                <Image
                  src={siteConfig.logo.src}
                  alt={siteConfig.logo.alt}
                  width={180}
                  height={164}
                  className="h-32 w-auto object-contain sm:h-36"
                />
                <span className="mt-4 text-xs font-medium uppercase tracking-widest text-neutral-500">
                  Official Brand Mark
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Visual + Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-[#F5F5F5] lg:col-span-7">
            <Image
              src="/images/living-room-showcase.jpg"
              alt="Modern living space featuring a HIKON Smart LED television"
              width={1376}
              height={768}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
              Our Focus
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#202124] sm:text-3xl">
              Designed for Clarity, Simplicity, and Trust
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              Choosing a television for your home should feel simple and
              reassuring. Instead of overwhelming shoppers with confusing jargon,
              HIKON organizes its range clearly by screen size and design style.
            </p>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              From compact 24&quot; Smart D/G TVs for personal spaces to 43&quot;
              LED Google and FL models for family living rooms, every product is
              presented transparently with direct customer support.
            </p>

            <div className="pt-2">
              <Link
                href="/tvs"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E3182B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C61324]"
              >
                Explore Our Televisions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="border-t border-neutral-200/80 bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-neutral-200/80 bg-white p-7"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F5F5]">
                    <Icon className="h-5 w-5 text-[#E3182B]" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#202124]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
