"use client";

import { useEffect, useRef } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
  title?: string;
  colorTheme?: "cyan" | "orange" | "blue" | "green" | "purple";
}

const themeColors = {
  cyan: {
    primaryTextColor: "#67e8f9",
    primaryBorderColor: "#67e8f9",
    arrowheadColor: "#67e8f9",
    lineColor: "#67e8f9",
  },
  orange: {
    primaryTextColor: "#fb923c",
    primaryBorderColor: "#fb923c",
    arrowheadColor: "#fb923c",
    lineColor: "#fb923c",
  },
  blue: {
    primaryTextColor: "#60a5fa",
    primaryBorderColor: "#60a5fa",
    arrowheadColor: "#60a5fa",
    lineColor: "#60a5fa",
  },
  green: {
    primaryTextColor: "#4ade80",
    primaryBorderColor: "#4ade80",
    arrowheadColor: "#4ade80",
    lineColor: "#4ade80",
  },
  purple: {
    primaryTextColor: "#a78bfa",
    primaryBorderColor: "#a78bfa",
    arrowheadColor: "#a78bfa",
    lineColor: "#a78bfa",
  },
};

export default function MermaidDiagram({
  chart,
  title,
  colorTheme = "cyan",
}: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<string>("");
  const themeRef = useRef<string>("");

  useEffect(() => {
    if (
      !containerRef.current ||
      (chartRef.current === chart && themeRef.current === colorTheme)
    )
      return;

    const colors = themeColors[colorTheme];

    mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      securityLevel: "loose",
      fontFamily: "var(--font-geist-sans)",
      themeVariables: {
        primaryTextColor: colors.primaryTextColor,
        primaryBorderColor: colors.primaryBorderColor,
        arrowheadColor: colors.arrowheadColor,
        lineColor: colors.lineColor,
        secondaryTextColor: "#a1a1aa",
        tertiaryTextColor: "#71717a",
        primaryColor: "#27272a",
        secondaryColor: "#18181b",
        tertiaryColor: "#09090b",
        background: "#18181b",
        mainBkgColor: "#18181b",
        secondBkgColor: "#27272a",
        tertiaryBkgColor: "#09090b",
        edgeLabelBackground: "#27272a",
        clusterBkgColor: "#27272a",
        clusterBorder: "#3f3f46",
        defaultLinkColor: colors.lineColor,
        titleColor: colors.primaryTextColor,
        actorBorder: colors.primaryBorderColor,
        actorBkg: "#27272a",
        actorTextColor: colors.primaryTextColor,
        actorLineColor: colors.lineColor,
        signalColor: colors.primaryTextColor,
        signalTextColor: colors.primaryTextColor,
        labelBoxBkgColor: "#27272a",
        labelBoxBorderColor: colors.primaryBorderColor,
        labelTextColor: colors.primaryTextColor,
        loopTextColor: colors.primaryTextColor,
        noteBorderColor: colors.primaryBorderColor,
        noteBkgColor: "#27272a",
        noteTextColor: colors.primaryTextColor,
        activationBorderColor: colors.primaryBorderColor,
        activationBkgColor: "#3f3f46",
        sequenceNumberColor: "#18181b",
        sectionBkgColor: "#27272a",
        altBkgColor: "#27272a",
        altBkgColorOdd: "#3f3f46",
        sectionBkgColor2: "#27272a",
        excludeBkgColor: "#18181b",
        taskBorderColor: colors.primaryBorderColor,
        taskBkgColor: "#27272a",
        taskTextLightColor: colors.primaryTextColor,
        taskTextColor: colors.primaryTextColor,
        taskTextDarkColor: colors.primaryTextColor,
        taskTextOutsideColor: colors.primaryTextColor,
        taskTextClickableColor: colors.primaryTextColor,
        activeTaskBorderColor: colors.primaryBorderColor,
        activeTaskBkgColor: "#3f3f46",
        gridColor: "#3f3f46",
        doneTaskBkgColor: "#27272a",
        doneTaskBorderColor: colors.primaryBorderColor,
        critBorderColor: colors.primaryBorderColor,
        critBkgColor: "#3f3f46",
      },
    });

    const id = `mermaid-${Math.random().toString(36).slice(2, 11)}`;

    mermaid
      .render(id, chart)
      .then((result) => {
        if (containerRef.current) {
          containerRef.current.innerHTML = result.svg;
          chartRef.current = chart;
          themeRef.current = colorTheme;
        }
      })
      .catch((error) => {
        console.error("Erro ao renderizar diagrama Mermaid:", error);
        if (containerRef.current) {
          containerRef.current.innerHTML = `<p class="text-red-500 text-sm">Erro ao renderizar diagrama: ${error.message}</p>`;
        }
      });
  }, [chart, colorTheme]);

  return (
    <div className="my-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
      {title && (
        <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </h3>
      )}
      <div
        ref={containerRef}
        className="mermaid-container flex items-center justify-center overflow-auto"
      />
    </div>
  );
}

