import { cn } from "@/lib/utils";

type KinzaCanProps = {
  flavor: string;
  bodyColor: string;
  topColor?: string;
  textColor?: string;
  highlight?: string;
  className?: string;
};

export function KinzaCan({
  flavor,
  bodyColor,
  topColor = "oklch(0.78 0.04 80)",
  textColor = "#ffffff",
  highlight = "rgba(255,255,255,0.55)",
  className,
}: KinzaCanProps) {
  return (
    <svg
      viewBox="0 0 220 480"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-full select-none drop-shadow-2xl", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id={`bodyGrad-${flavor}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={bodyColor} stopOpacity="0.85" />
          <stop offset="40%" stopColor={bodyColor} stopOpacity="1" />
          <stop offset="65%" stopColor={bodyColor} stopOpacity="0.7" />
          <stop offset="100%" stopColor={bodyColor} stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`topGrad-${flavor}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={topColor} stopOpacity="0.7" />
          <stop offset="50%" stopColor={topColor} stopOpacity="1" />
          <stop offset="100%" stopColor={topColor} stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={`shine-${flavor}`} cx="0.3" cy="0.3" r="0.8">
          <stop offset="0%" stopColor={highlight} stopOpacity="0.7" />
          <stop offset="60%" stopColor={highlight} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Top lid */}
      <ellipse
        cx="110"
        cy="34"
        rx="78"
        ry="14"
        fill={`url(#topGrad-${flavor})`}
      />
      <ellipse
        cx="110"
        cy="32"
        rx="74"
        ry="11"
        fill="none"
        stroke={topColor}
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      {/* Pull tab */}
      <rect
        x="92"
        y="26"
        width="36"
        height="6"
        rx="3"
        fill={topColor}
        opacity="0.9"
      />
      <circle
        cx="110"
        cy="29"
        r="2.5"
        fill="none"
        stroke={bodyColor}
        strokeWidth="1"
        opacity="0.6"
      />

      {/* Body */}
      <path
        d="M32 38 Q 32 32, 40 32 L 180 32 Q 188 32, 188 38 L 188 432 Q 188 444, 178 446 Q 110 460, 42 446 Q 32 444, 32 432 Z"
        fill={`url(#bodyGrad-${flavor})`}
      />

      {/* Inner shine */}
      <path
        d="M32 38 Q 32 32, 40 32 L 180 32 Q 188 32, 188 38 L 188 432 Q 188 444, 178 446 Q 110 460, 42 446 Q 32 444, 32 432 Z"
        fill={`url(#shine-${flavor})`}
        opacity="0.4"
      />

      {/* Top accent band */}
      <rect
        x="32"
        y="66"
        width="156"
        height="8"
        fill={topColor}
        opacity="0.55"
      />
      <rect
        x="32"
        y="78"
        width="156"
        height="2"
        fill={topColor}
        opacity="0.3"
      />

      {/* Bottom accent band */}
      <rect
        x="32"
        y="402"
        width="156"
        height="2"
        fill={topColor}
        opacity="0.3"
      />
      <rect
        x="32"
        y="408"
        width="156"
        height="8"
        fill={topColor}
        opacity="0.55"
      />

      {/* KINZA wordmark */}
      <text
        x="110"
        y="180"
        textAnchor="middle"
        fill={textColor}
        fontFamily="Bricolage Grotesque, Outfit, system-ui, sans-serif"
        fontWeight="800"
        fontSize="44"
        letterSpacing="-0.02em"
      >
        KINZA
      </text>

      {/* Flavor name */}
      <text
        x="110"
        y="250"
        textAnchor="middle"
        fill={textColor}
        opacity="0.9"
        fontFamily="Bricolage Grotesque, Outfit, system-ui, sans-serif"
        fontWeight="500"
        fontSize="20"
        letterSpacing="0.04em"
      >
        {flavor.toUpperCase()}
      </text>

      {/* Volume marker */}
      <text
        x="110"
        y="360"
        textAnchor="middle"
        fill={textColor}
        opacity="0.65"
        fontFamily="Bricolage Grotesque, Outfit, system-ui, sans-serif"
        fontWeight="600"
        fontSize="14"
        letterSpacing="0.18em"
      >
        250 ML
      </text>

      {/* Vertical highlight stripe */}
      <rect
        x="46"
        y="40"
        width="6"
        height="400"
        rx="3"
        fill="rgba(255,255,255,0.35)"
      />
      <rect
        x="56"
        y="40"
        width="2"
        height="400"
        rx="1"
        fill="rgba(255,255,255,0.18)"
      />

      {/* Bottom rim */}
      <ellipse
        cx="110"
        cy="450"
        rx="68"
        ry="6"
        fill="rgba(0,0,0,0.18)"
      />
    </svg>
  );
}

export const KINZA_FLAVORS = [
  {
    slug: "cola",
    name: "Cola",
    tagline: "Klassisk og dyb",
    bodyColor: "oklch(0.32 0.12 25)",
    topColor: "oklch(0.84 0.04 80)",
    textColor: "#fef3c7",
    highlight: "rgba(255, 220, 180, 0.5)",
    accentBg: "#1a0a0a",
    accentText: "#ffd2c5",
    splash:
      "https://images.unsplash.com/photo-1764066183399-e0cc917dc14b?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  },
  {
    slug: "cola-diet",
    name: "Cola Diet",
    tagline: "Lige så vild — ingen sukker",
    bodyColor: "oklch(0.22 0.05 280)",
    topColor: "oklch(0.86 0.04 80)",
    textColor: "#f5d0fe",
    highlight: "rgba(220, 200, 255, 0.5)",
    accentBg: "#0d0a1a",
    accentText: "#f0c0ff",
    splash:
      "https://images.unsplash.com/photo-1763178947981-e0501747d184?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  },
  {
    slug: "orange",
    name: "Orange",
    tagline: "Som en sommerformiddag",
    bodyColor: "oklch(0.7 0.2 55)",
    topColor: "oklch(0.94 0.04 75)",
    textColor: "#fff7ed",
    highlight: "rgba(255, 240, 200, 0.6)",
    accentBg: "#ff7e1c",
    accentText: "#1a0a00",
    splash:
      "https://images.unsplash.com/photo-1680169829098-cb89351bd04a?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  },
  {
    slug: "blackcurrant",
    name: "Blackcurrant",
    tagline: "Mørk, sødmefuld, levende",
    bodyColor: "oklch(0.36 0.16 305)",
    topColor: "oklch(0.86 0.04 290)",
    textColor: "#f5e9ff",
    highlight: "rgba(220, 200, 255, 0.5)",
    accentBg: "#2d1b4e",
    accentText: "#e8d5ff",
    splash:
      "https://images.unsplash.com/photo-1685188445504-4169a4c92c76?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  },
  {
    slug: "lemon",
    name: "Lemon",
    tagline: "Ren, klar, syrlig",
    bodyColor: "oklch(0.88 0.18 100)",
    topColor: "oklch(0.94 0.04 95)",
    textColor: "#1a1a0a",
    highlight: "rgba(255, 250, 200, 0.7)",
    accentBg: "#fde047",
    accentText: "#1a1a0a",
    splash:
      "https://images.unsplash.com/photo-1671791519732-720c8ddbf400?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  },
  {
    slug: "lemon-zero",
    name: "Lemon Zero",
    tagline: "Lemon. Punkt og slut.",
    bodyColor: "oklch(0.92 0.14 115)",
    topColor: "oklch(0.96 0.04 110)",
    textColor: "#1a2a05",
    highlight: "rgba(255, 255, 200, 0.7)",
    accentBg: "#d4f456",
    accentText: "#1a2a05",
    splash:
      "https://images.unsplash.com/photo-1625813506062-ccb45305a4cc?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  },
  {
    slug: "citrus",
    name: "Citrus",
    tagline: "Lime, grapefrugt, vild luft",
    bodyColor: "oklch(0.78 0.2 145)",
    topColor: "oklch(0.94 0.04 130)",
    textColor: "#052e16",
    highlight: "rgba(220, 255, 220, 0.6)",
    accentBg: "#4ade80",
    accentText: "#052e16",
    splash:
      "https://images.unsplash.com/photo-1770123366843-a0950ba0f92c?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  },
  {
    slug: "pomegranate",
    name: "Pomegranate",
    tagline: "Granatæble — uforskammet smuk",
    bodyColor: "oklch(0.5 0.22 12)",
    topColor: "oklch(0.86 0.04 25)",
    textColor: "#fff1f2",
    highlight: "rgba(255, 200, 200, 0.55)",
    accentBg: "#be123c",
    accentText: "#fff1f2",
    splash:
      "https://images.unsplash.com/photo-1648326969254-d4dbae4b012b?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  },
] as const;

export type KinzaFlavor = (typeof KINZA_FLAVORS)[number];
