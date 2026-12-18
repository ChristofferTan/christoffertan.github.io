import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/content/index.js";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { SessionProvider } from "@/components/ask/SessionProvider";

const geistSans = localFont({ src: "./fonts/GeistVF.woff", variable: "--font-geist-sans", weight: "100 900" });
const geistMono = localFont({ src: "./fonts/GeistMonoVF.woff", variable: "--font-geist-mono", weight: "100 900" });

const description =
  "Christoffer Tan is a Master of Business Analytics candidate at MIT Sloan, from Palembang, Indonesia. Ask about his work, or browse his years in Rewind.";

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: "Christoffer Tan", template: "%s · Christoffer Tan" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Christoffer Tan",
    title: "Christoffer Tan",
    description,
    url: "/",
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Hey, I’m Christoffer. Ask and Rewind." }],
  },
  twitter: { card: "summary_large_image", title: "Christoffer Tan", description, images: ["/og.png"] },
  authors: [{ name: profile.name, url: profile.siteUrl }],
};

export const viewport = {
  themeColor: "#F4F5F2",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-dvh flex-col bg-ivory text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SessionProvider>
          <Header />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
