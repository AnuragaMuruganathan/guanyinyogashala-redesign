import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

// Montserrat is the typeface of the Guan Yin Yoga Shala logo; it is used for the whole site.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Guan Yin Yoga Shala | Hotel Tugu Bali, Canggu",
  description:
    "Yoga on the upper floor of Hotel Tugu Bali in Canggu, beside the centuries-old statue of Guan Yin. Daily classes, walk-ins from IDR 150.000.",
  openGraph: {
    title: "Guan Yin Yoga Shala | Hotel Tugu Bali",
    description: "Daily yoga classes in Canggu's most soulful seaside shala.",
    images: [{ url: "/img/shala-1440.webp", width: 1440, height: 600 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f4ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
