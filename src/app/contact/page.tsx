import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import {
  buildGmailComposeUrl,
  buildWhatsAppUrl,
  siteConfig,
} from "@/data/siteConfig";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact HIKON for LED and Smart LED television inquiries, availability, and orders in Bangladesh.",
};

export default function ContactPage() {
  const directWhatsApp = buildWhatsAppUrl("Hello HIKON Team, I have an inquiry.");
  const directGmail = buildGmailComposeUrl({
    subject: "HIKON Television Inquiry",
  });
  const gulistanMapLocation =
    siteConfig.contact.locations.find(
      (loc) => loc.id === "bangabandhu-avenue"
    ) || siteConfig.contact.locations[0];
  return (
    <div className="bg-white">
      <div className="border-b border-neutral-200/80 bg-[#F5F5F5]/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
            Contact HIKON
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Have questions about a specific TV model, pricing confirmation, or
            delivery? Reach out using the form or contact channels below.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Form */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold tracking-tight text-[#202124]">
              Send Us a Message
            </h2>
            <p className="mt-1.5 text-sm text-neutral-500">
              Our team will follow up regarding your selected HIKON model.
            </p>
            <div className="mt-6">
              <Suspense
                fallback={
                  <div className="py-8 text-center text-sm text-neutral-500">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>

          {/* Contact Placeholders & Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-[#F5F5F5]/60 p-6 sm:p-8">
              <h2 className="text-lg font-bold tracking-tight text-[#202124]">
                Business Contact Details
              </h2>
              <p className="mt-1 text-xs text-neutral-500">
                Direct phone, WhatsApp order desk, and email support.
              </p>

              <dl className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-neutral-200/80 bg-white p-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E3182B]" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Phone Number
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#202124]">
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="transition hover:text-[#E3182B]"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-neutral-200/80 bg-white p-4">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#078B43]" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      WhatsApp Order &amp; Support
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#202124]">
                      <a
                        href={directWhatsApp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-[#078B43]"
                      >
                        {siteConfig.contact.whatsappDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-neutral-200/80 bg-white p-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-neutral-600" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Email Address (Opens Gmail)
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#202124]">
                      <a
                        href={directGmail}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all transition hover:text-[#E3182B]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-neutral-200/80 bg-white p-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-600" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Shop Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium leading-relaxed text-[#202124]">
                      <a
                        href={siteConfig.contact.googleMapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-[#E3182B]"
                      >
                        {siteConfig.contact.address}
                      </a>
                    </dd>
                    <a
                      href={siteConfig.contact.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E3182B] hover:underline"
                    >
                      Open Udayan Market in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-neutral-200/80 bg-white p-4">
                  <Share2 className="mt-0.5 h-4 w-4 shrink-0 text-neutral-600" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Social Media
                    </dt>
                    <dd className="mt-2">
                      <SocialLinks variant="contact" />
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Google Maps Integration (Udayan Market, Gulistan) */}
        <section className="mt-12 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xs">
          <div className="flex flex-col justify-between gap-3 border-b border-neutral-200 bg-[#F5F5F5]/70 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E3182B]">
                {gulistanMapLocation.label}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#202124]">
                {gulistanMapLocation.address}
              </p>
            </div>
            <a
              href={gulistanMapLocation.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#E3182B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#C61324]"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <iframe
            title="HIKON Shop Location - Udayan Market, Gulistan, Dhaka-1000"
            src={gulistanMapLocation.googleMapsEmbedUrl}
            className="h-80 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </div>
    </div>
  );
}
