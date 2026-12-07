import { ImageResponse } from "next/og";

import { SITE_NAME } from "@lib/site";

/** Image files must declare `size` and `contentType` as literals (Next reads them statically); keep them at 1200×630 PNG. */
const OG_SIZE = { width: 1200,
  height: 630 };

// ImageResponse can't read CSS variables, so these mirror the dark-theme tokens in styles/globals.css.
const COLORS = {
  background: "hsl(232, 47%, 8%)",
  primaryGlow: "hsla(196, 92%, 60%, 0.15)",
  nebulaGlow: "hsla(265, 89%, 72%, 0.2)",
  foreground: "hsl(220, 40%, 96%)",
  muted: "hsl(225, 20%, 70%)",
  primary: "hsl(196, 92%, 60%)"
};

interface OgImageProps {
  title: string
  /** Small line above the title, e.g. "Blog" or a date. */
  kicker?: string
  /** Line under the title, e.g. the author or the role. */
  footer?: string
}

/** The shared social preview card: dark "deep space" background, kicker, title and footer. */
export function renderOgImage({ title, kicker, footer }: OgImageProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: COLORS.background,
          backgroundImage: `radial-gradient(circle at 85% 15%, ${COLORS.nebulaGlow}, transparent 45%), radial-gradient(circle at 10% 90%, ${COLORS.primaryGlow}, transparent 40%)`,
          color: COLORS.foreground
        }}
      >
        <div style={{ display: "flex",
          fontSize: 28,
          fontWeight: 600,
          letterSpacing: 4,
          textTransform: "uppercase",
          color: COLORS.primary }}>
          {kicker ?? SITE_NAME}
        </div>
        <div style={{ display: "flex",
          fontSize: title.length > 60 ? 60 : 76,
          fontWeight: 700,
          lineHeight: 1.1,
          maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 28,
          color: COLORS.muted }}>
          <span>{footer ?? ""}</span>
          <span style={{ color: COLORS.foreground,
            fontWeight: 700 }}>monstercodes.dev</span>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
