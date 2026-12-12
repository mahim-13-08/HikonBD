"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers, Mic } from "lucide-react";

const SHOWCASE_MODES = [
  {
    id: "frameless",
    label: "Frameless Series",
    eyebrow: "Edge-to-Edge Aesthetic",
    title: "Minimal Bezel. Maximum Immersion.",
    description:
      "Ultra-thin borders allow the screen to blend into your living room wall or console, keeping attention purely on what you watch.",
    image: "/images/tv-frameless-front.jpg",
    alt: "HIKON Frameless Smart LED TV front studio view",
    ctaLabel: "Explore FL Series TVs",
    ctaHref: "/tvs?type=FL",
    icon: Layers,
  },
  {
    id: "voice",
    label: "Smart Voice Control",
    eyebrow: "Effortless Everyday Control",
    title: "Built for Modern Smart Living.",
    description:
      "Pair refined Smart LED clarity with responsive voice-enabled remote control so everyone at home can navigate with ease.",
    image: "/images/tv-profile-remote.jpg",
    alt: "HIKON Smart LED TV angled profile and minimal voice remote",
    ctaLabel: "Explore Voice & Google TVs",
    ctaHref: "/tvs?type=D%2FG+Voice",
    icon: Mic,
  },
];

export function LandingCraftShowcase() {
  const [activeId, setActiveId] = useState<"frameless" | "voice">("frameless");
  const active =
    SHOWCASE_MODES.find((m) => m.id === activeId) || SHOWCASE_MODES[0];

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Left Interactive Selector & Story */}
      <div className="space-y-6 lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
            Crafted Simplicity
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
            Designed Around Your Space
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Switch between HIKON&apos;s signature design approaches, or browse
            our full collection on the All TVs page.
          </p>
        </div>

        {/* Interactive Mode Switcher */}
        <div className="space-y-3" role="tablist" aria-label="HIKON TV design highlights">
          {SHOWCASE_MODES.map((mode) => {
            const Icon = mode.icon;
            const isSelected = mode.id === activeId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(mode.id as "frameless" | "voice")}
                className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-[#E3182B]/40 bg-white shadow-sm ring-1 ring-[#E3182B]/10"
                    : "border-neutral-200/80 bg-[#F5F5F5]/60 hover:border-neutral-300 hover:bg-white"
                }`}
              >
                <div
                  className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                    isSelected
                      ? "bg-[#E3182B] text-white"
                      : "bg-white text-[#202124] ring-1 ring-neutral-200"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#202124]">
                      {mode.label}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-opacity duration-300 ${
                        isSelected ? "bg-[#E3182B] opacity-100" : "opacity-0"
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                    {mode.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href="/tvs"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#E3182B] px-5 py-3 text-sm font-semibold text-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:bg-[#C61324] sm:w-auto"
          >
            View All TVs
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={active.ctaHref}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-[#202124] transition duration-200 hover:bg-[#F5F5F5] sm:w-auto"
          >
            {active.ctaLabel}
          </Link>
        </div>
      </div>

      {/* Right Animated Studio Frame */}
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-[#F5F5F5] p-3 shadow-sm sm:p-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
            {SHOWCASE_MODES.map((mode) => {
              const isVisible = mode.id === activeId;
              return (
                <div
                  key={mode.id}
                  aria-hidden={!isVisible}
                  className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isVisible
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-[1.03] opacity-0"
                  }`}
                >
                  <Image
                    src={mode.image}
                    alt={mode.alt}
                    width={1200}
                    height={896}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between px-2 pb-1">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E3182B]">
                {active.eyebrow}
              </p>
              <p className="text-sm font-semibold text-[#202124]">
                {active.title}
              </p>
            </div>
            <span className="inline-flex shrink-0 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-600">
              24&quot; · 32&quot; · 43&quot;
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
