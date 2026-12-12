"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, X, ArrowRight } from "lucide-react";
import { TV_PRODUCTS } from "@/data/products";
import { formatBDT, siteConfig } from "@/data/siteConfig";
import { useInquiry } from "@/context/InquiryContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/tvs", label: "All TVs" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { openInquiry } = useInquiry();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  useEffect(() => {
    if (!searchOpen && !mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setSearchQuery("");
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [searchOpen, mobileOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return TV_PRODUCTS.slice(0, 4);
    return TV_PRODUCTS.filter(
      (tv) =>
        tv.name.toLowerCase().includes(q) ||
        tv.screenSize.toLowerCase().includes(q) ||
        tv.tvType.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    closeSearch();
    router.push(trimmed ? `/tvs?q=${encodeURIComponent(trimmed)}` : "/tvs");
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Official HIKON Logo on clean white background */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center rounded-md bg-white px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3182B]"
            aria-label="HIKON Home"
          >
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={52}
              height={48}
              priority
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#202124]"
                      : "text-neutral-600 hover:text-[#202124]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#E3182B]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (searchOpen) {
                  closeSearch();
                } else {
                  setSearchOpen(true);
                }
              }}
              aria-label="Search televisions"
              aria-expanded={searchOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#202124] transition hover:bg-[#F5F5F5]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                closeSearch();
                openInquiry();
              }}
              aria-label="Open order inquiry"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 text-sm font-medium text-[#202124] transition hover:border-[#E3182B]/40 hover:bg-[#F5F5F5]"
            >
              <ShoppingBag className="h-[17px] w-[17px] text-[#E3182B]" strokeWidth={1.9} />
              <span className="hidden sm:inline">Order Inquiry</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#202124] transition hover:bg-[#F5F5F5] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-neutral-200 bg-white px-4 py-4 shadow-lg md:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? "bg-[#F5F5F5] text-[#E3182B]"
                        : "text-[#202124] hover:bg-[#F5F5F5]"
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              <Link
                href="/order"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-[#202124] hover:bg-[#F5F5F5]"
              >
                <span>Order Now</span>
                <ArrowRight className="h-4 w-4 text-neutral-400" />
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#202124]/40 px-3 pt-4 backdrop-blur-[2px] sm:px-4 sm:pt-20"
          onClick={closeSearch}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search HIKON Televisions"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center border-b border-neutral-200 px-4"
            >
              <Search className="h-5 w-5 shrink-0 text-neutral-400" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search HIKON TVs by size or type (e.g. 32", FL, Voice, Google)...'
                className="w-full bg-transparent px-3.5 py-4 text-base text-[#202124] placeholder:text-neutral-400 outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-[#202124]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>

            <div className="max-h-80 overflow-y-auto p-3">
              <p className="px-2.5 pb-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                {searchQuery.trim() ? "Matching Models" : "Popular TV Models"}
              </p>

              {searchResults.length === 0 ? (
                <div className="px-3 py-8 text-center text-sm text-neutral-500">
                  No television models match &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                <ul className="space-y-1">
                  {searchResults.map((tv) => (
                    <li key={tv.id}>
                      <Link
                        href={`/tvs/${tv.slug}`}
                        onClick={closeSearch}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 transition hover:bg-[#F5F5F5]"
                      >
                        <div className="flex items-center gap-3.5">
                          <Image
                            src={tv.images[0].src}
                            alt={tv.name}
                            width={56}
                            height={44}
                            className="h-11 w-14 rounded-md border border-neutral-200 bg-white object-cover"
                          />
                          <div>
                            <p className="text-sm font-medium text-[#202124]">
                              {tv.name}
                            </p>
                            <p className="text-xs text-neutral-500">
                              {tv.screenSize} · {tv.tvType}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-semibold tabular-nums text-[#202124]">
                          {formatBDT(tv.priceBdt)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-neutral-200 bg-[#F5F5F5]/60 px-4 py-3 text-xs text-neutral-500">
              <span>Press Enter to filter in All TVs catalog</span>
              <Link
                href="/tvs"
                onClick={closeSearch}
                className="font-semibold text-[#E3182B] hover:underline"
              >
                Browse All TVs →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
