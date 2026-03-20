import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://atelierlumiere.example"),
  title: {
    default: "Atelier Lumiere",
    template: "%s | Atelier Lumiere"
  },
  description: "An experimental photography portfolio with bilingual storytelling and motion-led presentation."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

export function generateViewport() {
  return {
    themeColor: "#0b0d10"
  };
}
