import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

import { ThemeProvider } from "next-themes";
import { ZnConnectivityProvider } from "@/core/services/connectivity/ZnConnectivityProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Orchestra Platform",
  description: "Enterprise AI-native orchestration platform",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const messages = await getMessages();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ZnConnectivityProvider>
            {children}
          </ZnConnectivityProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
