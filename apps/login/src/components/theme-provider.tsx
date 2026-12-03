"use client";
import { ThemeProvider as ThemeP } from "next-themes";
import { ReactNode } from "react";

// Always dark: Come and Stay's sign-in card is white text on a dark photo.
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeP attribute="class" defaultTheme="dark" forcedTheme="dark" storageKey="cp-theme" value={{ dark: "dark" }}>
      {children}
    </ThemeP>
  );
}
