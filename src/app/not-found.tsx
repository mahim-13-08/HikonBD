import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#E3182B]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-sm text-neutral-600">
        The television model or page you requested is unavailable. Browse our
        complete lineup of HIKON Smart LED TVs below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/tvs"
          className="inline-flex items-center gap-2 rounded-lg bg-[#E3182B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C61324]"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse All TVs
        </Link>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-[#202124] transition hover:bg-[#F5F5F5]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
