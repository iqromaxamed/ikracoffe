"use client";

import React from "react";

interface IkraLogoProps {
  variant?: "light" | "dark" | "monochrome";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

export function IkraLogo({
  variant = "dark",
  size = "md",
  showTagline = false,
  className = "",
}: IkraLogoProps) {
  const iconSizes = {
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-14 w-14",
  };

  const titleSizes = {
    sm: "text-lg tracking-[0.2em]",
    md: "text-xl tracking-[0.22em]",
    lg: "text-2xl sm:text-3xl tracking-[0.24em]",
  };

  const colors = {
    light: {
      ring: "#D49B65",
      cup: "#F5EBDD",
      bean: "#B87942",
      steam: "#D49B65",
      bg: "rgba(184, 121, 66, 0.14)",
      text: "text-cream",
      sub: "text-cream/65",
    },
    dark: {
      ring: "#B87942",
      cup: "#24140E",
      bean: "#B87942",
      steam: "#B87942",
      bg: "rgba(59, 36, 24, 0.06)",
      text: "text-espresso",
      sub: "text-coffee/65",
    },
    monochrome: {
      ring: "currentColor",
      cup: "currentColor",
      bean: "currentColor",
      steam: "currentColor",
      bg: "transparent",
      text: "text-current",
      sub: "text-current opacity-70",
    },
  }[variant];

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        {/* Outer refined luxury badge circle */}
        <circle cx="32" cy="32" r="30" fill={colors.bg} />
        <circle
          cx="32"
          cy="32"
          r="29"
          stroke={colors.ring}
          strokeWidth="1.5"
        />
        <circle
          cx="32"
          cy="32"
          r="24.5"
          stroke={colors.ring}
          strokeWidth="0.6"
          strokeOpacity="0.55"
        />

        {/* Delicate rising steam lines shaped like aroma waves */}
        <path
          d="M25.5 19.5C24.2 17.6 26.8 15.8 25.5 13.5"
          stroke={colors.steam}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M31.5 18C30 15.8 33 13.8 31.5 11.2"
          stroke={colors.steam}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M37.5 19.5C36.2 17.6 38.8 15.8 37.5 13.5"
          stroke={colors.steam}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Sculpted espresso cup silhouette */}
        <path
          d="M17.5 25.5H43.5V35.2C43.5 42.4 37.7 48.2 30.5 48.2C23.3 48.2 17.5 42.4 17.5 35.2V25.5Z"
          fill={colors.cup}
        />

        {/* Graceful handle */}
        <path
          d="M43.5 28.5H46.5C49.5 28.5 51.8 30.8 51.8 33.8C51.8 36.8 49.5 39.2 46.5 39.2H42.6"
          stroke={colors.cup}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Negative-space coffee bean crest nestled inside the cup */}
        <ellipse
          cx="30.5"
          cy="36.2"
          rx="4.6"
          ry="6.1"
          transform="rotate(-18 30.5 36.2)"
          fill={colors.bean}
        />
        <path
          d="M28.6 31.3C30.4 34 30.6 37.8 32.4 41.1"
          stroke={colors.cup}
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        {/* Minimalist saucer line */}
        <path
          d="M15.5 50.8C20.5 52.3 40.5 52.3 45.5 50.8"
          stroke={colors.ring}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold uppercase ${titleSizes[size]} ${colors.text}`}
        >
          IKRA<span className="text-caramel">SHOP</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[10px] font-medium uppercase tracking-[0.28em] ${colors.sub}`}
          >
            Specialty Coffee Roasters
          </span>
        )}
      </span>
    </span>
  );
}
