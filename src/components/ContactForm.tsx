"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { TV_PRODUCTS } from "@/data/products";
import { buildGmailComposeUrl, buildWhatsAppUrl } from "@/data/siteConfig";

export function ContactForm() {
  const searchParams = useSearchParams();
  const modelFromQuery = searchParams.get("model") || "";
  return <ContactFormInner key={modelFromQuery} initialModel={modelFromQuery} />;
}

function ContactFormInner({ initialModel }: { initialModel: string }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [interestedModel, setInterestedModel] = useState(initialModel);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!contact.trim())
      next.contact = "Please enter your phone number or email.";
    if (!message.trim()) next.message = "Please enter your message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const whatsappText = [
    "Hello HIKON Team, I have an inquiry:",
    interestedModel ? `• Model of Interest: ${interestedModel}` : null,
    name.trim() ? `• Name: ${name.trim()}` : null,
    contact.trim() ? `• Contact: ${contact.trim()}` : null,
    message.trim() ? `• Message: ${message.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappTarget = buildWhatsAppUrl(whatsappText);
  const gmailTarget = buildGmailComposeUrl({
    subject: interestedModel
      ? `HIKON Inquiry: ${interestedModel}`
      : "HIKON Television Inquiry",
    body: whatsappText,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    if (typeof window !== "undefined") {
      window.open(whatsappTarget.url, "_blank", "noopener,noreferrer");
    }
  };

  if (submitted) {
    return (
      <div className="space-y-5 rounded-xl border border-[#078B43]/25 bg-[#078B43]/[0.04] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#078B43]" />
          <div>
            <h3 className="text-lg font-semibold text-[#202124]">
              Inquiry Received
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              Thank you, {name.trim()}. Your message has been prepared. For the
              fastest response, you can also send it directly to HIKON on
              WhatsApp.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappTarget.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#078B43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#067538]"
          >
            <MessageCircle className="h-4 w-4" />
            Send via WhatsApp
          </a>
          <a
            href={gmailTarget}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#202124] transition hover:bg-neutral-50"
          >
            <Mail className="h-4 w-4 text-[#E3182B]" />
            Send via Gmail
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-[#202124] transition hover:bg-neutral-50"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-[#202124]"
          >
            Your Name <span className="text-[#E3182B]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: "" }));
            }}
            placeholder="Full name"
            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-[#202124] placeholder:text-neutral-400 outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#E3182B]">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-info"
            className="mb-1.5 block text-sm font-medium text-[#202124]"
          >
            Phone or Email <span className="text-[#E3182B]">*</span>
          </label>
          <input
            id="contact-info"
            type="text"
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              if (errors.contact) setErrors((p) => ({ ...p, contact: "" }));
            }}
            placeholder="01XXX-XXXXXX or email"
            className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-[#202124] placeholder:text-neutral-400 outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
          />
          {errors.contact && (
            <p className="mt-1 text-xs text-[#E3182B]">{errors.contact}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-model"
          className="mb-1.5 block text-sm font-medium text-[#202124]"
        >
          TV Model of Interest{" "}
          <span className="font-normal text-neutral-400">(Optional)</span>
        </label>
        <select
          id="contact-model"
          value={interestedModel}
          onChange={(e) => setInterestedModel(e.target.value)}
          className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-[#202124] outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
        >
          <option value="">General Inquiry</option>
          {TV_PRODUCTS.map((tv) => (
            <option key={tv.id} value={`${tv.name} (৳${tv.priceBdt.toLocaleString("en-US")})`}>
              {tv.name} - ৳{tv.priceBdt.toLocaleString("en-US")}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-[#202124]"
        >
          Message <span className="text-[#E3182B]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: "" }));
          }}
          placeholder="Ask about availability, model details, or delivery..."
          className="w-full resize-none rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-[#202124] placeholder:text-neutral-400 outline-none transition focus:border-[#E3182B] focus:ring-2 focus:ring-[#E3182B]/15 sm:text-sm"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#E3182B]">{errors.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E3182B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#C61324]"
        >
          <Send className="h-4 w-4" />
          Send Message
        </button>
        <a
          href={whatsappTarget.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#202124] transition hover:border-[#078B43]/50 hover:bg-[#078B43]/[0.04] hover:text-[#078B43]"
        >
          <MessageCircle className="h-4 w-4 text-[#078B43]" />
          WhatsApp
        </a>
      </div>
    </form>
  );
}
