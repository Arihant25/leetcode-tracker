'use client'

import { Inter } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import { ThemeProvider } from "@/components/theme-provider";
import { useEffect } from "react";
import "@/i18n"; // Import i18n configuration
import { I18nextProvider, useTranslation } from "react-i18next";
import i18n from "@/i18n";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={i18n.language} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicons/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <I18nextProvider i18n={i18n}>
          <ThemeWrapper>
            <Navbar />
            {children}
          </ThemeWrapper>
        </I18nextProvider>
      </body>
    </html>
  );
}

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const savedColor = localStorage.getItem('color');
    if (savedColor) {
      document.documentElement.setAttribute('data-color', savedColor);
    } else {
      document.documentElement.setAttribute('data-color', 'default');
    }
  }, []); // Empty dependency array to run only once on mount

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Provider>{children}</Provider>
    </ThemeProvider>
  );
}
