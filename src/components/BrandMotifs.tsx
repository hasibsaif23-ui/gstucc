import React from "react";
import { cn } from "@/lib/utils";

/**
 * Official GSTU Career Club Graphic Library Motifs (Brand System PDFs):
 * 01. Diagonal Stripe Bands       -> BrandDiagonalRibbon
 * 02. Layered Corner Waves        -> BrandWaveCorner
 * 03. Orbital Arc & Node          -> BrandOrbitalArc
 * 04. 4x4 Dot Grid                -> BrandDotGrid4x4
 * 05. Diamond Divider             -> BrandDiamondDivider
 * 06. Brush Highlight             -> BrandBrushHighlight
 * 07. Skewed Badge (-12°)         -> BrandSkewedBadge
 * 08. Growth Arrow                -> BrandGrowthArrow
 * 09. Flowing Wave Footer         -> BrandFlowingWaveFooter
 * +   Club Crest Watermark        -> BrandCrestWatermark
 */

/* 01. Diagonal Stripe Bands — Headers & section dividers */
export function BrandDiagonalRibbon({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-3 w-full overflow-hidden bg-[#063F38] ${
        flip ? "scale-x-[-1]" : ""
      }`}
    >
      <div className="absolute inset-y-0 left-0 w-[68%] bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#17595D]" />
      <div
        className="bg-brand-stripes absolute inset-y-0 left-[66%] w-28 opacity-90"
        style={{ clipPath: "polygon(18% 0, 100% 0, 82% 100%, 0% 100%)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-[30%] bg-[#232935]"
        style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />
    </div>
  );
}

/* 02. Layered Corner Waves — Section corners and soft layered backgrounds */
export function BrandWaveCorner({
  position = "top-right",
  variant = "light",
}: {
  position?: "top-right" | "top-left" | "bottom-left" | "bottom-right";
  variant?: "light" | "dark";
}) {
  const posClass =
    position === "top-right"
      ? "top-0 right-0"
      : position === "top-left"
        ? "top-0 left-0 scale-x-[-1]"
        : position === "bottom-left"
          ? "bottom-0 left-0 rotate-180"
          : "bottom-0 right-0 scale-y-[-1]";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 220"
      fill="none"
      className={`pointer-events-none absolute ${posClass} h-36 w-52 sm:h-48 sm:w-72 opacity-90`}
    >
      {/* Outer Pale Mint / Aqua Soft Layer */}
      <path
        d="M320 0H84C138 66 206 116 320 150V0Z"
        fill={variant === "dark" ? "#1ECAD3" : "#17595D"}
        fillOpacity={variant === "dark" ? "0.14" : "0.07"}
      />
      {/* Middle Primary Teal Ribbon */}
      <path
        d="M320 0H142C184 54 238 92 320 118V0Z"
        fill={variant === "dark" ? "#17595D" : "#17595D"}
        fillOpacity={variant === "dark" ? "0.34" : "0.12"}
      />
      {/* Inner Forest Teal Core */}
      <path
        d="M320 0H202C232 40 270 68 320 84V0Z"
        fill={variant === "dark" ? "#063F38" : "#063F38"}
        fillOpacity={variant === "dark" ? "0.52" : "0.16"}
      />
      <path
        d="M110 0C160 62 224 106 320 136"
        stroke={variant === "dark" ? "#1ECAD3" : "#17595D"}
        strokeOpacity={variant === "dark" ? "0.38" : "0.24"}
        strokeWidth="1.5"
      />
    </svg>
  );
}

/* 03. Orbital Arc & Node — Modern progress & tech accent (Graphic Library 03) */
export function BrandOrbitalArc({
  className = "top-6 right-6 h-32 w-32",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const strokeColor = variant === "dark" ? "#1ECAD3" : "#17595D";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      className={cn("pointer-events-none absolute", className)}
    >
      <path
        d="M18 14C28 104 82 152 168 160"
        stroke={strokeColor}
        strokeOpacity={variant === "dark" ? "0.35" : "0.28"}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="84"
        cy="126"
        r="5.5"
        fill={strokeColor}
        fillOpacity={variant === "dark" ? "0.85" : "0.75"}
      />
      <circle
        cx="84"
        cy="126"
        r="11"
        stroke={strokeColor}
        strokeOpacity={variant === "dark" ? "0.3" : "0.22"}
        strokeWidth="1.25"
      />
    </svg>
  );
}

/* 04. 4x4 Dot Grid — Geometric corner texture (Graphic Library 04) */
export function BrandDotGrid4x4({
  className = "top-6 right-6 h-12 w-12",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const dotColor = variant === "dark" ? "#1ECAD3" : "#17595D";
  const coords = [6, 20, 34, 48];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 54 54"
      fill="none"
      className={cn("pointer-events-none absolute", className)}
    >
      {coords.map((cy) =>
        coords.map((cx) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="2.4"
            fill={dotColor}
            fillOpacity={variant === "dark" ? "0.45" : "0.35"}
          />
        ))
      )}
    </svg>
  );
}

/* 05. Diamond Divider — Refined section separator (Graphic Library 05) */
export function BrandDiamondDivider({
  className = "my-4",
  variant = "light",
  align = "center",
}: {
  className?: string;
  variant?: "light" | "dark";
  align?: "left" | "center";
}) {
  const color = variant === "dark" ? "#1ECAD3" : "#17595D";
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center gap-3",
        align === "center" ? "justify-center" : "justify-start",
        className
      )}
    >
      <span
        className="h-[1.5px] w-14 sm:w-20 rounded-full opacity-55"
        style={{ backgroundColor: color }}
      />
      <span
        className="h-2.5 w-2.5 rotate-45 shrink-0"
        style={{ backgroundColor: color }}
      />
      <span
        className="h-[1.5px] w-14 sm:w-20 rounded-full opacity-55"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

/* 06. Brush Highlight — Organic emphasis tag backdrop (Graphic Library 06) */
export function BrandBrushHighlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex items-center px-4 py-1.5", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 260 54"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M12 10C65 4 198 3 248 9C255 15 256 38 247 45C194 51 64 50 11 44C4 37 4 17 12 10Z"
          fill="#063F38"
          fillOpacity="0.92"
        />
        <path
          d="M18 14C86 9 182 8 242 13C246 19 246 35 241 41C180 45 86 45 18 40C13 34 13 20 18 14Z"
          fill="#17595D"
          fillOpacity="0.45"
        />
      </svg>
      <span className="relative z-10">{children}</span>
    </span>
  );
}

/* 07. Skewed Badge (-12°) — Authentic GSTUCC poster label (Graphic Library 07) */
export function BrandSkewedBadge({
  children,
  variant = "teal",
  className,
}: {
  children: React.ReactNode;
  variant?: "teal" | "forest" | "navy";
  className?: string;
}) {
  const bgClass =
    variant === "forest"
      ? "bg-[#063F38] text-[#5EEAD4]"
      : variant === "navy"
        ? "bg-[#232935] text-white"
        : "bg-[#17595D] text-white";
  return (
    <span
      className={cn(
        "inline-flex items-center -skew-x-12 rounded-sm px-3 py-1 shadow-xs",
        bgClass,
        className
      )}
    >
      <span className="skew-x-12 inline-flex items-center gap-1.5">{children}</span>
    </span>
  );
}

/* 08. Growth Arrow — Sweeping upward curve for stats & progress (Graphic Library 08) */
export function BrandGrowthArrow({
  className = "h-10 w-10",
  variant = "dark",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const fill = variant === "dark" ? "#1ECAD3" : "#17595D";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 100"
      fill="none"
      className={cn("pointer-events-none", className)}
    >
      <path
        d="M10 86C46 82 76 62 92 26L80 22L108 6L114 38L102 33C86 73 50 92 10 86Z"
        fill={fill}
        fillOpacity={variant === "dark" ? "0.26" : "0.18"}
      />
    </svg>
  );
}

/* 09. Flowing Wave Footer — Layered curved wave transition (Graphic Library 09) */
export function BrandFlowingWaveFooter({
  topBg = "#063F38",
}: {
  topBg?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden leading-none"
      style={{ backgroundColor: topBg }}
    >
      <svg
        viewBox="0 0 1440 76"
        preserveAspectRatio="none"
        className="block h-10 sm:h-14 w-full"
      >
        <path
          d="M0 32C280 78 580 -8 960 36C1180 62 1330 56 1440 34V76H0V32Z"
          fill="#E7F1EF"
          fillOpacity="0.16"
        />
        <path
          d="M0 44C320 82 640 8 1020 46C1210 65 1350 58 1440 42V76H0V44Z"
          fill="#17595D"
          fillOpacity="0.58"
        />
        <path
          d="M0 54C360 84 720 22 1080 54C1250 69 1365 66 1440 54V76H0V54Z"
          fill="#232935"
        />
      </svg>
    </div>
  );
}

/* Crest Watermark — Subtle upward-arrow emblem silhouette */
export function BrandCrestWatermark({
  className = "right-[-60px] top-10 h-80 w-80 opacity-[0.045]",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      className={`pointer-events-none absolute ${className}`}
    >
      <path
        d="M100 22C56.9 22 22 56.9 22 100C22 143.1 56.9 178 100 178C136.4 178 167 153 175.6 119.2"
        stroke="#17595D"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M42 138C78 134 114 114 134 62L118 56L154 24L168 72L152 66C131 124 88 148 42 138Z"
        fill="#17595D"
      />
    </svg>
  );
}
