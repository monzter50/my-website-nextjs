"use client";
import { Minus, Plus, RotateCcw, X } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@components/ui/button";

export interface DiagramViewerLabels {
  open: string
  close: string
  zoomIn: string
  zoomOut: string
  reset: string
}

interface MermaidViewerProps {
  svg: string
  title: string
  labels: DiagramViewerLabels
  onClose: () => void
}

const MIN_SCALE = 0.25;
const MAX_SCALE = 4;
const STEP = 1.25;

const clamp = (scale: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));

/**
 * Full-screen view of a rendered diagram: buttons, Ctrl/⌘ + wheel or trackpad pinch to zoom,
 * drag (mouse) or scroll (touch) to pan, and + / - / 0 on the keyboard. Mounted only while open.
 */
export default function MermaidViewer({ svg, title, labels, onClose }: MermaidViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const naturalWidth = useRef(0);
  const fitScale = useRef(1);
  // Point of the diagram (as a fraction of its size) to keep centred after a zoom.
  const focus = useRef<{ x: number, y: number } | null>(null);
  const drag = useRef<{ x: number, y: number, left: number, top: number } | null>(null);
  const [ scale, setScale ] = useState(1);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  // Start fitted to the screen width, never blown up past 2×.
  useEffect(() => {
    const chart = contentRef.current?.querySelector("svg");
    const viewport = viewportRef.current;
    if (!chart || !viewport) {
      return;
    }
    naturalWidth.current = chart.viewBox.baseVal?.width || chart.getBoundingClientRect().width;
    fitScale.current = clamp(Math.min(2, (viewport.clientWidth - 32) / naturalWidth.current));
    setScale(fitScale.current);
  }, [ svg ]);

  useEffect(() => {
    const chart = contentRef.current?.querySelector("svg");
    const viewport = viewportRef.current;
    if (!chart || !viewport || !naturalWidth.current) {
      return;
    }
    chart.style.maxWidth = "none";
    chart.style.height = "auto";
    chart.style.width = `${naturalWidth.current * scale}px`;
    if (focus.current) {
      viewport.scrollLeft = focus.current.x * viewport.scrollWidth - viewport.clientWidth / 2;
      viewport.scrollTop = focus.current.y * viewport.scrollHeight - viewport.clientHeight / 2;
      focus.current = null;
    }
  }, [ scale ]);

  const zoom = useCallback((next: (current: number) => number) => {
    const viewport = viewportRef.current;
    if (viewport) {
      focus.current = {
        x: (viewport.scrollLeft + viewport.clientWidth / 2) / viewport.scrollWidth,
        y: (viewport.scrollTop + viewport.clientHeight / 2) / viewport.scrollHeight
      };
    }
    setScale((current) => clamp(next(current)));
  }, []);

  // React registers wheel listeners as passive, so preventDefault needs a native one.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) {
        return;
      }
      event.preventDefault();
      zoom((current) => current * Math.exp(-event.deltaY / 200));
    };
    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [ zoom ]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "+" || event.key === "=") {
      zoom((current) => current * STEP);
    } else if (event.key === "-") {
      zoom((current) => current / STEP);
    } else if (event.key === "0") {
      zoom(() => fitScale.current);
    }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // Touch pans by scrolling natively; dragging is for the mouse.
    if (event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }
    const viewport = event.currentTarget;
    drag.current = { x: event.clientX,
      y: event.clientY,
      left: viewport.scrollLeft,
      top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) {
      return;
    }
    event.currentTarget.scrollLeft = start.left - (event.clientX - start.x);
    event.currentTarget.scrollTop = start.top - (event.clientY - start.y);
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onKeyDown={onKeyDown}
      // A click on the dialog itself (not its content) is a click on the backdrop.
      onClick={(event) => event.target === dialogRef.current && onClose()}
      className="m-auto flex h-[90vh] w-[95vw] max-w-none flex-col overflow-hidden rounded-lg border border-border bg-card p-0 text-foreground shadow-lg backdrop:bg-background/80"
    >
      <div className="flex items-center gap-1 border-b border-border px-3 py-2">
        <p className="m-0 flex-1 truncate text-sm font-semibold">{title}</p>
        <Button type="button" variant="ghost" size="icon" aria-label={labels.zoomOut} disabled={scale <= MIN_SCALE} onClick={() => zoom((current) => current / STEP)}>
          <Minus aria-hidden="true" />
        </Button>
        <span className="w-12 text-center text-xs tabular-nums text-muted-foreground" aria-live="polite">{Math.round(scale * 100)}%</span>
        <Button type="button" variant="ghost" size="icon" aria-label={labels.zoomIn} disabled={scale >= MAX_SCALE} onClick={() => zoom((current) => current * STEP)}>
          <Plus aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" aria-label={labels.reset} onClick={() => zoom(() => fitScale.current)}>
          <RotateCcw aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" aria-label={labels.close} onClick={onClose}>
          <X aria-hidden="true" />
        </Button>
      </div>
      <div
        ref={viewportRef}
        role="region"
        aria-label={title}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="flex flex-1 cursor-grab overflow-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring active:cursor-grabbing"
      >
        <div
          ref={contentRef}
          className="m-auto p-4 [&_.lineWrapper_line]:!stroke-[hsl(var(--muted-foreground))]"
          // Same sanitized Mermaid output the inline figure shows.
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>
    </dialog>
  );
}
