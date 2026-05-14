import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ESC Movement — Turn Every Second Into Real Earnings",
  description:
    "Watch short ads, earn USDT points, and cash out to your Binance wallet. ESC Movement rewards every second you spend.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
