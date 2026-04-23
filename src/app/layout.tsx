import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Blockchain Voting System",
  description: "Decentralized voting system using ERC20 tokens on Ethereum",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
