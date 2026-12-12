import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { InquiryProvider } from "@/context/InquiryContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OrderInquiryDrawer } from "@/components/OrderInquiryDrawer";

export const metadata: Metadata = {
  title: {
    default: "HIKON | LED & Smart LED Televisions in Bangladesh",
    template: "%s | HIKON",
  },
  description:
    "Discover HIKON Smart LED TVs, designed to bring exceptional entertainment and modern technology into your home across Bangladesh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className="h-full">
      <body className="flex min-h-full flex-col bg-white text-[#202124] antialiased">
        <InquiryProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <OrderInquiryDrawer />
        </InquiryProvider>
      </body>
    </html>
  );
}
