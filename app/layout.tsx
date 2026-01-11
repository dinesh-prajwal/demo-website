import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SchemaMarkup from "./components/SEO/SchemaMarkup";
import { ThemeProvider } from "./components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Rimaltics - IT Consultancy & Digital Marketing Agency | Custom Web Development",
  description:
    "Full-service IT consultancy & digital marketing agency specializing in custom web development, scalable architecture, AI-enabled solutions, and growth-driven marketing. We build high-performance, SEO-optimized applications for businesses of all sizes.",
  keywords: [
    "IT consultancy",
    "web development",
    "digital marketing",
    "custom web design",
    "scalable software architecture",
    "AI solutions",
    "e-commerce development",
    "healthcare software",
    "SaaS development",
    "SEO optimization",
    "performance optimization",
  ],
  authors: [{ name: "Rimaltics" }],
  openGraph: {
    title: "Rimaltics - IT Consultancy & Digital Marketing Agency",
    description:
      "Transform your business with scalable technology solutions. Custom web development, AI integration, and digital marketing services.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rimaltics - IT Consultancy & Digital Marketing Agency",
    description: "Transform your business with scalable technology solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://rimaltics.com",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <SchemaMarkup />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
