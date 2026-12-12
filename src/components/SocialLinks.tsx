"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteConfig";

interface SocialLinksProps {
  variant?: "footer" | "contact";
}

export function SocialLinks({ variant = "footer" }: SocialLinksProps) {
  const [notice, setNotice] = useState<string | null>(null);

  const items = [
    { label: "Facebook", url: siteConfig.social.facebookUrl },
    { label: "Instagram", url: siteConfig.social.instagramUrl },
    { label: "YouTube", url: siteConfig.social.youtubeUrl },
  ];

  const baseClass =
    variant === "footer"
      ? "inline-flex h-9 items-center rounded-lg border border-neutral-300 bg-white px-3 text-xs font-medium text-[#202124] transition hover:border-[#E3182B]/40 hover:text-[#E3182B]"
      : "rounded-md border border-neutral-200 bg-[#F5F5F5] px-2.5 py-1 text-xs font-medium text-[#202124] transition hover:border-[#E3182B]/40";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5">
        {items.map((item) =>
          item.url ? (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={baseClass}
            >
              {item.label}
            </a>
          ) : (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                setNotice(
                  `${item.label} link is a placeholder. Configure in src/data/siteConfig.ts.`
                )
              }
              title={`${item.label} link placeholder`}
              className={baseClass}
            >
              {item.label}
              {variant === "contact" ? " (Placeholder)" : ""}
            </button>
          )
        )}
      </div>
      {notice && (
        <p className="mt-2 text-xs text-neutral-500" role="status">
          {notice}
        </p>
      )}
    </div>
  );
}
