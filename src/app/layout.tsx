import type { Metadata } from "next";
import Script from "next/script";
import { RootProviders } from "@/app/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Marvel Hub — Every universe. One destination.",
    template: "%s | Marvel Hub",
  },
  description: "Explore Marvel films and series across studios, franchises, and cinematic universes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`try { var savedTheme = localStorage.getItem("marvel-hub:theme"); if (savedTheme === "light") document.documentElement.dataset.theme = "light"; } catch {}`}
        </Script>
      </head>
      <body>
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}
