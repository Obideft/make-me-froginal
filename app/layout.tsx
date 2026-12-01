import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAKE ME FROGINAL — Join Swamp City",
  description: "Turn your photo into a FROGINAL and claim your place in the growing pixel-art world of Swamp City.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}