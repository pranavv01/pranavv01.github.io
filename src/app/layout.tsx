import type { Metadata } from "next";
import { Lora, Manrope } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pranavv01.github.io";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pranav Anand | AI Engineer",
    template: "%s | Pranav Anand",
  },
  description:
    "AI Engineer building applied machine learning, RAG systems, intelligent energy analytics, and accessible software.",
  keywords: [
    "Pranav Anand",
    "AI Engineer",
    "Machine Learning Engineer",
    "RAG",
    "NILM",
    "Energy Analytics",
  ],
  authors: [{ name: "Pranav Anand" }],
  creator: "Pranav Anand",
  openGraph: {
    title: "Pranav Anand | AI Engineer",
    description:
      "Applied machine learning, RAG systems, intelligent energy analytics, and accessible software.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranav Anand | AI Engineer",
    description:
      "Applied machine learning, RAG systems, intelligent energy analytics, and accessible software.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
