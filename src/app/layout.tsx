import type { Metadata } from "next";
import "./globals.css";
import { dana } from "@/theme/fonts";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "AI Assistant",
  description: "AI Assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${dana.variable} font-sans`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
