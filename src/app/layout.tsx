import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { InquiryProvider } from "@/context/InquiryContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OrderInquiryDrawer } from "@/components/OrderInquiryDrawer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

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
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full"
    >
      <body className="flex min-h-full flex-col overflow-x-hidden bg-white text-[#202124] antialiased">
        <InquiryProvider>
          <Navbar />
          <main className="flex-1 overflow-x-hidden">{children}</main>
          <Footer />
          <OrderInquiryDrawer />
        </InquiryProvider>
      </body>
    </html>
  );
}
