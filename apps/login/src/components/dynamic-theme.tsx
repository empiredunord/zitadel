"use client";

import { BrandingSettings } from "@zitadel/proto/zitadel/settings/v2/branding_settings_pb";
import { Children, ReactNode, useMemo } from "react";
import { ThemeWrapper } from "./theme-wrapper";

/**
 * Every login screen renders inside this card: Come and Stay's sign-in card
 * (cas-fe src/pages/Auth), on the photo background from the root layout.
 *
 * Screens pass up to two children, as upstream: a title block, then the form.
 * The title block goes in the card's header. A single child is the whole body,
 * which is how the sign-in form matches cas-fe's card exactly (no title).
 */
export function DynamicTheme({
  branding,
  children,
}: {
  children: ReactNode | ((isSideBySide: boolean) => ReactNode);
  branding?: BrandingSettings;
}) {
  // Upstream's side-by-side layout isn't used: always the single card.
  const content: ReactNode = useMemo(
    () => (typeof children === "function" ? (children as (isSideBySide: boolean) => ReactNode)(false) : children),
    [children],
  );

  const parts = Children.toArray(content);
  const header = parts.length > 1 ? parts[0] : null;
  const body = parts.length > 1 ? parts.slice(1) : parts;

  return (
    <ThemeWrapper branding={branding}>
      <div className="cas-card">
        {header && <div className="cas-card-header">{header}</div>}
        <div className="cas-card-body">{body}</div>
      </div>
    </ThemeWrapper>
  );
}
