import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Stayloops — Home Rental in Lofoten, Norway",
  description:
    "A house that knows how to be quiet. A direct rental in Lofoten, Norway with wood stove, private sauna, and room for six.",
  openGraph: {
    title: "Stayloops — Home Rental in Lofoten, Norway",
    description:
      "A house that knows how to be quiet. A direct rental in Lofoten, Norway with wood stove, private sauna, and room for six.",
    type: "website",
    images: [
      {
        url: "/skandic/hero-poster.png",
        width: 1672,
        height: 941,
        alt: "Stayloops House in Lofoten, Norway",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#FAF9F6] text-[#1E201E] antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[#1F382B] focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <main id="main">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
