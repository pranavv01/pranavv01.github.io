import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pranavv01.github.io";

const sans = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Software Engineer building .NET and Spring Boot applications, LLM and RAG systems, and end-to-end machine learning pipelines. Project Associate at CSIR-CSIO, Chandigarh.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pranav Anand | Software Engineer",
    template: "%s | Pranav Anand",
  },
  description,
  keywords: [
    "Pranav Anand",
    "Software Engineer",
    "AI Engineer",
    "Spring Boot",
    ".NET",
    "RAG",
    "LLM",
    "Machine Learning",
    "NILM",
    "CSIR-CSIO",
  ],
  // Points every host (GitHub Pages, Netlify mirror) at the GitHub Pages URL.
  alternates: { canonical: "/" },
  authors: [{ name: "Pranav Anand", url: siteUrl }],
  creator: "Pranav Anand",
  openGraph: {
    title: "Pranav Anand | Software Engineer",
    description,
    url: siteUrl,
    type: "profile",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranav Anand | Software Engineer",
    description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#070a12",
  colorScheme: "dark light",
};

// Applied before paint so a saved light theme never flashes dark.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
