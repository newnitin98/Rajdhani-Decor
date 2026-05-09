import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajdhani Decor | Premium Home Furnishing & Décor — Jabalpur",
  description:
    "Rajdhani Decor is Jabalpur's premier destination for luxury curtains, sofa fabrics, blinds, wallpapers, sofa covers and complete home furnishing solutions. Visit our showroom in Wright Town.",
  keywords:
    "curtains Jabalpur, sofa fabric Jabalpur, blinds Jabalpur, wallpapers Jabalpur, home decor Jabalpur, Rajdhani Decor, home furnishing Wright Town",
  authors: [{ name: "Rajdhani Decor" }],
  openGraph: {
    title: "Rajdhani Decor | Premium Home Furnishing & Décor — Jabalpur",
    description:
      "Elevate every corner of your home. Premium curtains, sofa fabrics, blinds, wallpapers and complete home furnishing at Rajdhani Decor, Jabalpur.",
    url: "https://rajdhanidecor.in",
    siteName: "Rajdhani Decor",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rajdhani Decor — Premium Home Furnishing Jabalpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajdhani Decor | Premium Home Furnishing — Jabalpur",
    description:
      "Elevate every corner of your home with Rajdhani Decor. Premium curtains, sofa fabrics, blinds & wallpapers in Jabalpur.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#c9a96e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
