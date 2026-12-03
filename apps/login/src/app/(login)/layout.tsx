import "@/styles/globals.scss";
import "@/styles/cas.css";

import { LanguageProvider } from "@/components/language-provider";
import { Skeleton } from "@/components/skeleton";
import { ThemeProvider } from "@/components/theme-provider";
import * as Tooltip from "@radix-ui/react-tooltip";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import React, { Suspense } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("common");
  return { title: t("title") };
}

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
