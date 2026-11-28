import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://unknown-azonix.vercel.app"),
  title: {
    default: "UNKNOWN® — A space beyond the obvious",
    template: "%s — UNKNOWN®",
  },
  description: "An independent digital world for discovery, interactive experiments, generative making and immersive experiences.",
  applicationName: "UNKNOWN®",
  keywords: ["creative tools", "generative art", "interactive design", "digital experiments", "creative studio"],
  openGraph: {
    title: "UNKNOWN® — A space beyond the obvious",
    description: "Discover, interact, create and experience the unknown.",
    type: "website",
    siteName: "UNKNOWN®",
  },
  twitter: {
    card: "summary_large_image",
    title: "UNKNOWN® — A space beyond the obvious",
    description: "A digital world for discovery, interaction and creative making.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f1",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
