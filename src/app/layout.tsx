import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UNKNOWN® — Not everything needs to be known",
  description: "An independent digital space for discovery, interaction and creative making. Explore the Archive, Playground, Lab and The Unknown.",
  applicationName: "UNKNOWN®",
  openGraph: {
    title: "UNKNOWN® — Not everything needs to be known",
    description: "A digital space for curious minds. Discover, interact and make something of your own.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
