import "@/styles/globals.scss";
import "@/styles/cas.css";

import { LanguageProvider } from "@/components/language-provider";
import { Skeleton } from "@/components/skeleton";
import { ThemeProvider } from "@/components/theme-provider";
import * as Tooltip from "@radix-ui/react-tooltip";
import type { Metadata, Viewport } from "next";
import { getTranslations } from "next-intl/server";
import React, { Suspense } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("common");
  return { title: t("title") };
}

// The inputs use cas-fe's 14px text, and iOS Safari zooms in on focus for anything
// under 16px. maximum-scale=1 stops that; iOS still lets people pinch-zoom.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

// Come and Stay's sign-in page (cas-fe src/pages/Auth): the photo background
// with the screen's card centered on it. No language or theme switcher.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head />
      <body>
        <ThemeProvider>
          <Tooltip.Provider>
            <div className="cas-auth">
              <Suspense
                fallback={
                  <div className="cas-theme">
                    <div className="cas-card">
                      <Skeleton>
                        <div className="h-24"></div>
                      </Skeleton>
                    </div>
                  </div>
                }
              >
                <LanguageProvider>{children}</LanguageProvider>
              </Suspense>
            </div>
          </Tooltip.Provider>
        </ThemeProvider>
      </body>
    </html>
  );
}
