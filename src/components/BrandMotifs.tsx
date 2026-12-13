import React from "react";

/**
 * Brand Graphic Motifs derived from GSTU Career Club Branding Materials PDF:
 * - Pages 1–2: Letterhead diagonal silver-white stripes & dual-tone teal/navy ribbon
 * - Pages 5–7: Organic corner waves & watermark upward-arrow emblem
 */

export function BrandDiagonalRibbon({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-3 w-full overflow-hidden bg-[#063F38] ${
        flip ? "scale-x-[-1]" : ""
      }`}
    >
      {/* Left primary forest teal */}
      <div className="absolute inset-y-0 left-0 w-[68%] bg-gradient-to-r from-[#063F38] via-[#17595D] to-[#17595D]" />
      {/* Center diagonal silver stripes */}
      <div
        className="bg-brand-stripes absolute inset-y-0 left-[66%] w-28 opacity-85"
        style={{ clipPath: "polygon(18% 0, 100% 0, 82% 100%, 0% 100%)" }}
      />
      {/* Right deep navy accent */}
      <div
        className="absolute inset-y-0 right-0 w-[30%] bg-[#232935]"
        style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />
    </div>
  );
}

export function BrandWaveCorner({
  position = "top-right",
  variant = "light",
}: {
  position?: "top-right" | "bottom-left" | "bottom-right";
  variant?: "light" | "dark";
}) {
  const posClass =
    position === "top-right"
      ? "top-0 right-0"
      : position === "bottom-left"
        ? "bottom-0 left-0 rotate-180"
        : "bottom-0 right-0 rotate-90";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 220"
      fill="none"
      className={`pointer-events-none absolute ${posClass} h-36 w-52 sm:h-48 sm:w-72 opacity-85`}
    >
      <path
        d="M320 0H110C156 58 216 96 320 124V0Z"
        fill={variant === "dark" ? "#17595D" : "#063F38"}
        fillOpacity={variant === "dark" ? "0.35" : "0.09"}
      />
      <path
        d="M320 0H185C216 42 258 72 320 90V0Z"
        fill={variant === "dark" ? "#1ECAD3" : "#17595D"}
        fillOpacity={variant === "dark" ? "0.22" : "0.14"}
      />
      <path
        d="M126 0C168 58 230 98 320 124"
        stroke="#17595D"
        strokeOpacity={variant === "dark" ? "0.45" : "0.22"}
        strokeWidth="1.5"
      />
    </svg>
  );
}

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
