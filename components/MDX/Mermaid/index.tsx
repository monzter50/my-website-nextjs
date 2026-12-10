"use client";
import { Maximize2 } from "lucide-react";
import { useTheme } from "next-themes";
import React, { useEffect, useId, useState } from "react";

import { Button } from "@components/ui/button";
import { cn } from "@lib/utils";

import MermaidViewer, { DiagramViewerLabels } from "./MermaidViewer";

export interface MermaidProps {
  chart: string
  title?: string
  /** Accessible name when there's no title. */
  label: string
  errorLabel: string
  viewerLabels: DiagramViewerLabels
  className?: string
}

/** Reads a shadcn HSL token ("221 83% 48%") as a colour Mermaid can parse. */
function token(name: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
  return `hsl(${value.split(/\s+/).join(", ")})`;
}

/**
 * Mind maps and timelines colour branches from cScale0…11; Mermaid's derived defaults turn black in dark mode.
 * The chart tokens are light in dark mode and saturated in light mode, so primary-foreground reads on all of them.
 */
const SCALE = [ "chart-1", "chart-2", "chart-3", "chart-5" ];

function colorScale() {
  const vars: Record<string, string> = {};
  for (let i = 0; i < 12; i++) {
    vars[`cScale${i}`] = token(SCALE[i % SCALE.length]);
    vars[`cScaleLabel${i}`] = token("primary-foreground");
    // Otherwise Mermaid inverts the hue for timeline underlines and connectors.
    vars[`cScaleInv${i}`] = vars[`cScale${i}`];
  }
  // The mind map root node.
  vars.git0 = token("primary");
  vars.gitBranchLabel0 = token("primary-foreground");
  return vars;
}

function themeVariables() {
  return {
    ...colorScale(),
    fontFamily: "inherit",
    background: token("card"),
    primaryColor: token("secondary"),
    primaryTextColor: token("foreground"),
    primaryBorderColor: token("primary"),
    secondaryColor: token("accent"),
    tertiaryColor: token("muted"),
    lineColor: token("muted-foreground"),
    textColor: token("foreground"),
    noteBkgColor: token("muted"),
    noteTextColor: token("foreground"),
    noteBorderColor: token("border"),
    clusterBkg: token("muted"),
    clusterBorder: token("border"),
    edgeLabelBackground: token("card")
  };
}

/**
 * Renders a ```mermaid block. Mermaid (~600 kB) is imported only on pages that
 * have a diagram; until it loads, and if the chart has a syntax error, the
 * source is shown instead so nothing is lost.
 */
export default function Mermaid({ chart, title, label, errorLabel, viewerLabels, className }: MermaidProps) {
  const { resolvedTheme } = useTheme();
  const id = `mermaid-${useId().replace(/[^\w-]/g, "")}`;
  const [ svg, setSvg ] = useState<string | null>(null);
  const [ failed, setFailed ] = useState(false);
  const [ expanded, setExpanded ] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("mermaid")
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          darkMode: resolvedTheme === "dark",
          themeVariables: themeVariables()
        });
        const result = await mermaid.render(id, chart);
        if (!cancelled) {
          setSvg(result.svg);
          setFailed(false);
        }
      })
      .catch(() => {
        // Mermaid leaves its error graphic in <body> when parsing fails.
        document.getElementById(`d${id}`)?.remove();
        if (!cancelled) {
          setFailed(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [ chart, id, resolvedTheme ]);

  return (
    <figure className={cn("my-8", className)}>
      {svg && !failed
        ? (
          <div className="relative">
            <div
              role="img"
              aria-label={title ?? label}
              className="flex justify-center overflow-x-auto rounded-lg border border-border bg-card p-4 [&_svg]:h-auto [&_svg]:max-w-full [&_.lineWrapper_line]:!stroke-[hsl(var(--muted-foreground))]"
              // The timeline axis is stroked with cScaleLabel0 (the label colour), hence the override above.
              // Mermaid output, sanitized by its own DOMPurify pass (securityLevel "strict").
              dangerouslySetInnerHTML={{ __html: svg }}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={viewerLabels.open}
              title={viewerLabels.open}
              onClick={() => setExpanded(true)}
              className="absolute right-2 top-2 h-8 w-8 bg-card/90 print:hidden"
            >
              <Maximize2 aria-hidden="true" />
            </Button>
            {expanded && (
              <MermaidViewer svg={svg} title={title ?? label} labels={viewerLabels} onClose={() => setExpanded(false)} />
            )}
          </div>
        )
        : (
          <div className="rounded-lg border border-border bg-card">
            {failed && <p className="m-0 border-b border-border px-4 py-2 text-sm text-destructive">{errorLabel}</p>}
            <pre className="m-0 overflow-x-auto p-4 font-cousine text-sm leading-6 text-muted-foreground">{chart}</pre>
          </div>
        )}
      {title && <figcaption className="mt-2 text-center text-sm text-muted-foreground">{title}</figcaption>}
    </figure>
  );
}
