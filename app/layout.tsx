// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DSRT - Digital Smart Revise Technology",
    description: "Solusi Editing & Transformasi Digital dengan AI",
    };

    export default function RootLayout({
      children,
      }: {
        children: React.ReactNode;
        }) {
          return (
              <html lang="id">
                    <body className={`${inter.className} bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-[#cde9e9]`}>
                            {children}
                                  </body>
                                      </html>
                                        );
                                        }