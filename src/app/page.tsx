import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Headphones,
  Layers,
  Mic,
  Tv,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/Reveal";
import { LandingCraftShowcase } from "@/components/LandingCraftShowcase";

const WHY_CHOOSE_ITEMS = [
  {
    icon: Tv,
    title: "Modern Entertainment",
    description:
      "Thoughtfully curated LED and Smart LED televisions built to bring crisp, enjoyable viewing into everyday living spaces.",
  },
  {
    icon: Mic,
    title: "Smart Technology",
    description:
      "Connected smart experiences and voice-ready models designed to make finding content effortless for the whole family.",
  },
  {
    icon: Layers,
    title: "Elegant Designs",
    description:
      "Minimalist digital and edge-to-edge frameless silhouettes crafted to blend naturally into modern Bangladeshi homes.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Straightforward guidance from choosing the right screen size to direct order confirmation and delivery assistance.",
  },
];

const SIZE_CARDS = [
  {
    size: '24"',
    title: "Compact Everyday",
    description: "Ideal for bedrooms, personal desks, and cozy spaces.",
    href: "/tvs?size=24%22",
  },
  {
    size: '32"',
    title: "Versatile Living",
    description:
      "Available in D/G, DG Voice, FL, and FL Voice models for bedrooms and living rooms.",
    href: "/tvs?size=32%22",
  },
  {
    size: '43"',
    title: "Living Room Centerpiece",
    description:
      "Expansive framing for family rooms in D/G, D/G Voice, FL, FL Voice, and Google series.",
    href: "/tvs?size=43%22",
  },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Animated Hero Section */}
      <section className="relative overflow-hidden border-b border-neutral-100 bg-white">
        {/* Subtle ambient backdrop accent */}
        <div
          aria-hidden="true"
          className="animate-subtle-glow pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#E3182B]/[0.04] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-5">
            <div
              style={{ animationDelay: "40ms" }}
              className="animate-hero-up inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F5F5F5] px-3.5 py-1.5 text-xs font-medium text-[#202124]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#078B43] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#078B43]" />
              </span>
              Smart LED &amp; Frameless Television Series
            </div>

            <h1
              style={{ animationDelay: "120ms" }}
              className="animate-hero-up mt-5 text-3xl font-bold tracking-tight text-[#202124] sm:mt-6 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Experience Entertainment. Redefined.
            </h1>

            <p
              style={{ animationDelay: "200ms" }}
              className="animate-hero-up mt-4 max-w-lg text-sm leading-relaxed text-neutral-600 sm:mt-5 sm:text-lg"
            >
              Discover HIKON Smart LED TVs, designed to bring exceptional
              entertainment and modern technology into your home.
            </p>

            {/* Primary All TVs Button in First Section */}
            <div
              style={{ animationDelay: "280ms" }}
              className="animate-hero-up mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <Link
                href="/tvs"
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#E3182B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#C61324] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3182B] sm:w-auto"
              >
                <Tv className="h-4 w-4" />
                Explore All TVs
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#202124] transition duration-200 hover:-translate-y-0.5 hover:border-neutral-400 hover:bg-[#F5F5F5] sm:w-auto"
              >
                Contact Us
              </Link>
            </div>

            {/* Subtle Scroll Cue */}
            <div
              style={{ animationDelay: "380ms" }}
              className="animate-hero-up mt-10 hidden items-center gap-2 text-xs font-medium text-neutral-400 lg:inline-flex"
            >
              <ArrowDown className="animate-scroll-cue h-3.5 w-3.5 text-[#E3182B]" />
              <span>Scroll to explore HIKON craftsmanship</span>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div
              style={{ animationDelay: "160ms" }}
              className="animate-hero-scale relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#F5F5F5] shadow-sm"
            >
              <Image
                src="/images/living-room-showcase.jpg"
                alt="HIKON Smart LED television in a modern minimalist living room"
                width={1376}
                height={768}
                priority
                className="aspect-[16/9] w-full object-cover object-center transition duration-700 hover:scale-[1.02]"
              />
            </div>

            {/* Floating Badge */}
            <div className="animate-float-slow pointer-events-none mt-3 inline-flex items-center gap-2 rounded-xl border border-neutral-200/90 bg-white/95 px-3.5 py-2 shadow-sm backdrop-blur-xs sm:absolute sm:-bottom-4 sm:left-4 sm:mt-0 sm:px-4 sm:py-2.5 sm:shadow-md">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#E3182B]">
                HIKON Lineup
              </span>
              <span className="text-xs font-semibold text-[#202124]">
                24&quot; · 32&quot; · 43&quot; Smart LED TVs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Screen Size Highlights (Links to Dedicated /tvs Page) */}
      <section className="border-b border-neutral-100 bg-[#F5F5F5]/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SIZE_CARDS.map((card, idx) => (
              <Reveal key={card.size} delayMs={idx * 100}>
                <Link
                  href={card.href}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold tracking-tight text-[#202124]">
                        {card.size}
                      </span>
                      <span className="h-1 w-8 rounded-full bg-neutral-200 transition-all duration-300 group-hover:w-14 group-hover:bg-[#E3182B]" />
                    </div>
                    <h2 className="mt-3 text-base font-semibold text-[#202124] transition group-hover:text-[#E3182B]">
                      {card.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E3182B]">
                    Browse {card.size} TVs
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Animated Interactive Craftsmanship Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <LandingCraftShowcase />
        </Reveal>
      </section>

      {/* 4. Why Choose HIKON? */}
      <section className="border-y border-neutral-200/70 bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
                The HIKON Standard
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
                Why Choose HIKON?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Focused on reliable home entertainment with clean hardware design
                and approachable customer service.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 100}>
                  <div className="group flex h-full flex-col rounded-2xl border border-neutral-200/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-md">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F5F5] text-[#202124] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#E3182B]/10">
                      <Icon className="h-5 w-5 text-[#E3182B]" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-[#202124]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Brand Promotion Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-[#F5F5F5]/60">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="p-8 sm:p-12 lg:col-span-6 lg:p-14">
                <div className="inline-flex rounded-xl border border-neutral-200/80 bg-white p-2.5 shadow-2xs">
                  <Image
                    src={siteConfig.logo.src}
                    alt={siteConfig.logo.alt}
                    width={56}
                    height={51}
                    className="h-10 w-auto object-contain"
                  />
                </div>

                <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
                  Your Home. Your Entertainment. HIKON.
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base">
                  Whether you are upgrading a family living room with a 43&quot;
                  LED Google or FL display or choosing a compact 24&quot; Smart
                  D/G TV for everyday spaces, HIKON makes modern television
                  straightforward and accessible.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/tvs"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E3182B] px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#C61324]"
                  >
                    Visit All TVs Page
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/order"
                    className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-[#202124] transition duration-200 hover:-translate-y-0.5 hover:bg-neutral-50"
                  >
                    Place an Order Inquiry
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-center bg-[#F7F7F7] lg:col-span-6">
                <Image
                  src="/images/tv-frameless-front.jpg"
                  alt="HIKON Frameless Smart LED Television studio showcase"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-contain object-center transition duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
