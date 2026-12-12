import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  buildGmailComposeUrl,
  buildWhatsAppUrl,
  siteConfig,
} from "@/data/siteConfig";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const footerWhatsApp = buildWhatsAppUrl("Hello HIKON Team, I have an inquiry.");
  const footerGmail = buildGmailComposeUrl({
    subject: "HIKON Television Inquiry",
  });
  return (
    <footer className="border-t border-neutral-200 bg-[#F5F5F5] text-[#202124]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex rounded-xl border border-neutral-200/80 bg-white p-3 shadow-2xs"
              aria-label="HIKON Home"
            >
              <Image
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                width={72}
                height={66}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600">
              HIKON brings thoughtfully selected LED and Smart LED televisions
              designed for modern everyday entertainment in homes across{" "}
              {siteConfig.country}.
            </p>
            <div className="mt-5">
              <SocialLinks variant="footer" />
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/tvs"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  All TVs
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  Order Inquiry
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Television Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/tvs?size=24%22"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  24&quot; Smart LED TVs
                </Link>
              </li>
              <li>
                <Link
                  href="/tvs?size=32%22"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  32&quot; Smart LED TVs
                </Link>
              </li>
              <li>
                <Link
                  href="/tvs?size=43%22"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  43&quot; Smart LED TVs
                </Link>
              </li>
              <li>
                <Link
                  href="/tvs?type=FL"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  FL (Frameless) Series
                </Link>
              </li>
              <li>
                <Link
                  href="/tvs?type=Google"
                  className="text-neutral-700 transition hover:text-[#E3182B]"
                >
                  Google TV Series
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-600">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-medium text-[#202124] transition hover:text-[#E3182B]"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#078B43]" />
                <a
                  href={footerWhatsApp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#202124] transition hover:text-[#078B43]"
                >
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
                <a
                  href={footerGmail}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-[#202124] transition hover:text-[#E3182B]"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              {siteConfig.contact.locations.map((loc) => (
                <li key={loc.id} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
                  <a
                    href={loc.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-relaxed text-neutral-700 transition hover:text-[#E3182B]"
                  >
                    {loc.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-neutral-200/90 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            © 2026 {siteConfig.brandName}. All rights reserved.
          </p>
          <p>LED &amp; Smart LED Televisions · {siteConfig.country}</p>
        </div>
      </div>
    </footer>
  );
}
