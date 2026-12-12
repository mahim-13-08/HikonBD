import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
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
                      Business Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#202124]">
                      {siteConfig.contact.address ||
                        siteConfig.contact.addressPlaceholder}
                    </dd>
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

        {/* Google Maps Integration Placeholder */}
        <section className="mt-12 overflow-hidden rounded-2xl border border-neutral-200 bg-[#F5F5F5]">
          {siteConfig.contact.googleMapsEmbedUrl ? (
            <iframe
              title="HIKON Business Location"
              src={siteConfig.contact.googleMapsEmbedUrl}
              className="h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center px-6 text-center">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#E3182B] shadow-2xs ring-1 ring-neutral-200">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-[#202124]">
                Google Maps Location Placeholder
              </h3>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-neutral-500">
                Set <code className="rounded bg-white px-1.5 py-0.5">NEXT_PUBLIC_HIKON_MAPS_EMBED_URL</code> or update{" "}
                <code className="rounded bg-white px-1.5 py-0.5">siteConfig.contact.googleMapsEmbedUrl</code> to display your interactive showroom map here.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
