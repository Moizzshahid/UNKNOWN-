import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UNKNOWN® — A space beyond the obvious",
  description: "An independent digital platform for discovery, interaction and creative experimentation.",
  metadataBase: new URL("https://unknown.example"),
  openGraph: { title: "UNKNOWN®", description: "A space beyond the obvious.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}