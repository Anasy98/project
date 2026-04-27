"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Link from "@/components/Link/customLink";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowDown, Mail, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KinzaCan, KINZA_FLAVORS, type KinzaFlavor } from "./kinza-can";
import type { Messages } from "@/lib/i18n";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type CanCSSProperties = CSSProperties & {
  "--c": string;
  "--rot": string;
};

export function KinzaLanding({ messages: m }: { messages: Messages<"home"> }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroCanRef = useRef<HTMLDivElement>(null);
  const heroLettersRef = useRef<HTMLSpanElement[]>([]);
  const flavorRailRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const fizzRef = useRef<HTMLDivElement>(null);

  const [activeFlavorIndex, setActiveFlavorIndex] = useState(0);
  const flavors = KINZA_FLAVORS;

  useIsoLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const ctx = gsap.context(() => {
      // ─── Hero entrance ───
      const heroLetters = heroLettersRef.current.filter(Boolean);
      gsap.set(heroLetters, { yPercent: 130, rotate: 12, opacity: 0 });
      gsap.to(heroLetters, {
        yPercent: 0,
        rotate: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.08,
        ease: "expo.out",
        delay: 0.15,
      });

      gsap.from(".kinza-hero-tagline", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        delay: 0.5,
        ease: "power3.out",
      });
      gsap.from(".kinza-hero-sub", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        delay: 0.7,
        ease: "power3.out",
      });
      gsap.from(".kinza-hero-cta", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        delay: 0.85,
        stagger: 0.08,
        ease: "power3.out",
      });

      // Hero can — slow rotation + bobbing
      gsap.to(".kinza-hero-can", {
        y: -18,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".kinza-hero-can", {
        rotate: 6,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Hero scroll-out: letters scatter, can spins
      if (heroRef.current && heroCanRef.current) {
        const heroOut = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
        heroLetters.forEach((el, i) => {
          const dir = i % 2 === 0 ? -1 : 1;
          heroOut.to(
            el,
            { y: -60 * (i + 1), rotate: dir * 18, opacity: 0.2, ease: "none" },
            0,
          );
        });
        heroOut
          .to(
            ".kinza-hero-can",
            { rotate: 360, scale: 0.7, y: -120, ease: "none" },
            0,
          )
          .to(".kinza-hero-fade", { opacity: 0, ease: "none" }, 0);
      }

      // Floating bubbles in hero
      gsap.utils.toArray<HTMLElement>(".kinza-bubble").forEach((b, i) => {
        gsap.fromTo(
          b,
          { y: 0, opacity: 0 },
          {
            y: -120 - i * 8,
            opacity: 0.9,
            duration: 4 + (i % 3),
            repeat: -1,
            delay: i * 0.25,
            ease: "sine.out",
          },
        );
      });

      // ─── Pinned Flavor Rail ───
      if (flavorRailRef.current) {
        const slides = gsap.utils.toArray<HTMLElement>(
          ".kinza-flavor-slide",
          flavorRailRef.current,
        );

        slides.forEach((slide, i) => {
          ScrollTrigger.create({
            trigger: slide,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => setActiveFlavorIndex(i),
            onEnterBack: () => setActiveFlavorIndex(i),
          });

          const cans = slide.querySelectorAll(".kinza-flavor-can");
          const heading = slide.querySelectorAll(".kinza-flavor-heading > *");
          const sub = slide.querySelector(".kinza-flavor-sub");
          const splash = slide.querySelector(".kinza-flavor-splash");

          gsap.fromTo(
            cans,
            { yPercent: 30, rotate: -14, opacity: 0 },
            {
              yPercent: 0,
              rotate: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: slide,
                start: "top 70%",
                toggleActions: "play none none reverse",
              },
            },
          );
          if (heading.length) {
            gsap.fromTo(
              heading,
              { y: 60, opacity: 0, skewY: 4 },
              {
                y: 0,
                opacity: 1,
                skewY: 0,
                duration: 0.85,
                stagger: 0.07,
                ease: "expo.out",
                scrollTrigger: {
                  trigger: slide,
                  start: "top 70%",
                  toggleActions: "play none none reverse",
                },
              },
            );
          }
          if (sub) {
            gsap.fromTo(
              sub,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                delay: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: slide,
                  start: "top 70%",
                  toggleActions: "play none none reverse",
                },
              },
            );
          }
          if (splash) {
            gsap.to(splash, {
              yPercent: -30,
              ease: "none",
              scrollTrigger: {
                trigger: slide,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }

          // Float can on its slide
          gsap.to(cans, {
            y: -16,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 0.3,
          });
        });
      }

      // ─── Stats counter ───
      if (statsRef.current) {
        const counters = gsap.utils.toArray<HTMLElement>(
          ".kinza-counter",
          statsRef.current,
        );
        counters.forEach((el) => {
          const target = Number(el.dataset.target ?? "0");
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reset",
            },
            onUpdate: () => {
              el.textContent = Math.round(obj.val).toLocaleString("da-DK");
            },
          });
        });

        gsap.from(".kinza-stat-card", {
          y: 80,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // ─── Marquee infinite + parallax ───
      if (marqueeRef.current) {
        const track = marqueeRef.current.querySelector(".kinza-marquee-track");
        if (track) {
          const w = (track as HTMLElement).scrollWidth / 2;
          gsap.to(track, {
            x: -w,
            duration: 28,
            repeat: -1,
            ease: "none",
          });
        }
        gsap.to(".kinza-marquee-bg", {
          xPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // ─── Final CTA ───
      if (ctaRef.current) {
        gsap.from(".kinza-cta-line", {
          y: 80,
          opacity: 0,
          rotate: 4,
          duration: 1,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      }

      // ─── Section background morph (cross-page) ───
      // The flavor rail will swap its own background via React state, but we
      // also pulse the overall page tint slightly for cohesion.
      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeFlavor: KinzaFlavor = flavors[activeFlavorIndex] ?? flavors[0];

  return (
    <div
      ref={rootRef}
      className="kinza-landing relative isolate overflow-hidden"
    >
      {/* ═══ HERO ═══ */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-24 pt-32 sm:pt-40"
      >
        <div className="kinza-hero-fade pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.555_0.215_26/0.18),transparent_55%),radial-gradient(circle_at_75%_80%,oklch(0.86_0.155_78/0.22),transparent_60%)]" />
          <div
            className="absolute inset-0 opacity-40 mix-blend-soft-light"
            style={{
              backgroundImage:
                "radial-gradient(circle, currentColor 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              color: "var(--foreground)",
            }}
          />
        </div>

        {/* Floating bubbles */}
        <div
          ref={fizzRef}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          {Array.from({ length: 18 }).map((_, i) => {
            const size = 6 + ((i * 7) % 22);
            const left = (i * 53) % 100;
            const bottom = -10 - (i % 5) * 8;
            return (
              <span
                key={i}
                className="kinza-bubble absolute rounded-full bg-primary/30 blur-[1px]"
                style={{
                  width: size,
                  height: size,
                  left: `${left}%`,
                  bottom: `${bottom}%`,
                }}
              />
            );
          })}
        </div>

        <div className="relative z-10 flex w-full max-w-7xl flex-col items-center gap-8 text-center">
          <div className="kinza-hero-tagline inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground backdrop-blur">
            <Sparkles className="size-3.5 text-primary" />
            {m.heroTagline}
          </div>

          <h1
            className="font-sans text-foreground"
            style={{
              fontSize: "clamp(4rem, 18vw, 18rem)",
              lineHeight: 0.85,
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
            aria-label={m.heroTitle}
          >
            <span className="inline-flex overflow-hidden pb-2">
              {Array.from(m.heroTitle).map((ch, i) => (
                <span
                  key={`${ch}-${i}`}
                  ref={(el) => {
                    if (el) heroLettersRef.current[i] = el;
                  }}
                  className="inline-block"
                  style={{
                    color:
                      i % 2 === 0 ? "var(--foreground)" : "var(--primary)",
                  }}
                >
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          <p className="kinza-hero-sub max-w-xl text-balance text-base text-muted-foreground sm:text-xl">
            {m.heroDescription}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Button
              size="lg"
              className="kinza-hero-cta group h-12 rounded-full px-7 text-base font-semibold sm:h-14 sm:px-9"
              asChild
            >
              <Link href="/products">
                {m.heroGetStarted}
                <ArrowRight className="ms-2 size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="kinza-hero-cta h-12 rounded-full border-foreground/20 bg-transparent px-7 text-base sm:h-14 sm:px-9"
              asChild
            >
              <Link href="#smage">{m.heroSeeFeatures}</Link>
            </Button>
          </div>

          {/* Hero can */}
          <div
            ref={heroCanRef}
            className="kinza-hero-can pointer-events-none absolute -bottom-10 right-[6%] hidden h-[55vh] max-h-[640px] w-auto sm:block"
            style={{ aspectRatio: "220 / 480" }}
          >
            <KinzaCan
              flavor={flavors[0].name}
              bodyColor={flavors[0].bodyColor}
              topColor={flavors[0].topColor}
              textColor={flavors[0].textColor}
              highlight={flavors[0].highlight}
            />
          </div>
          <div
            className="kinza-hero-can pointer-events-none absolute -bottom-12 left-[4%] hidden h-[40vh] max-h-[460px] w-auto rotate-[-12deg] opacity-90 lg:block"
            style={{ aspectRatio: "220 / 480" }}
          >
            <KinzaCan
              flavor={flavors[6].name}
              bodyColor={flavors[6].bodyColor}
              topColor={flavors[6].topColor}
              textColor={flavors[6].textColor}
              highlight={flavors[6].highlight}
            />
          </div>

          <div className="kinza-hero-cta absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground sm:flex">
            <span>{m.heroScroll}</span>
            <ArrowDown className="size-3 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ═══ INTRO STRIP ═══ */}
      <section className="relative overflow-hidden border-y border-border bg-foreground py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 text-background">
          <p className="font-medium text-base sm:text-lg">{m.introBanner}</p>
        </div>
      </section>

      {/* ═══ FLAVOR RAIL ═══ */}
      <section
        id="smage"
        ref={flavorRailRef}
        className="kinza-flavor-rail relative transition-colors duration-700"
        style={{
          background: activeFlavor.accentBg,
          color: activeFlavor.accentText,
        }}
      >
        <div
          className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-current/10 px-4 py-4 backdrop-blur sm:px-8"
          style={{
            background: `${activeFlavor.accentBg}cc`,
            color: activeFlavor.accentText,
          }}
        >
          <span className="text-xs uppercase tracking-[0.32em] opacity-80">
            {m.flavorRailLabel}
          </span>
          <span className="font-mono text-sm tabular-nums opacity-80">
            {String(activeFlavorIndex + 1).padStart(2, "0")} /{" "}
            {String(flavors.length).padStart(2, "0")}
          </span>
        </div>

        {flavors.map((f, i) => (
          <article
            key={f.slug}
            className="kinza-flavor-slide relative flex min-h-[100svh] items-center overflow-hidden"
            style={
              {
                "--c": f.accentText,
                "--rot": `${(i % 2 === 0 ? -1 : 1) * 6}deg`,
              } as CanCSSProperties
            }
          >
            {/* Splash background */}
            <div
              className="kinza-flavor-splash pointer-events-none absolute inset-0 -z-0 opacity-25 mix-blend-screen"
              style={{
                backgroundImage: `url(${f.splash})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "saturate(1.2)",
              }}
            />
            <div className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-br from-transparent via-current/0 to-current/15" />

            <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-20 sm:gap-16 lg:grid-cols-[1.2fr_1fr]">
              <div className="flex flex-col gap-6">
                <span className="font-mono text-xs uppercase tracking-[0.4em] opacity-70">
                  {String(i + 1).padStart(2, "0")} · KINZA
                </span>
                <h2
                  className="kinza-flavor-heading font-sans"
                  style={{
                    fontSize: "clamp(3rem, 11vw, 11rem)",
                    fontWeight: 800,
                    lineHeight: 0.9,
                    letterSpacing: "-0.04em",
                  }}
                >
                  {f.name.split(" ").map((word, wi) => (
                    <span
                      key={wi}
                      className="block overflow-hidden"
                      aria-hidden={wi > 0 ? "false" : undefined}
                    >
                      <span className="block">{word}</span>
                    </span>
                  ))}
                </h2>
                <p className="kinza-flavor-sub max-w-md text-balance text-lg sm:text-2xl opacity-90">
                  {f.tagline}
                </p>

                <div className="kinza-flavor-sub flex flex-wrap gap-3 pt-4">
                  <span className="rounded-full border border-current/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em]">
                    250 ML
                  </span>
                  <span className="rounded-full border border-current/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em]">
                    {m.flavorTag30Pack}
                  </span>
                  <span className="rounded-full border border-current/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em]">
                    105 KR
                  </span>
                </div>
              </div>

              <div
                className="kinza-flavor-can relative mx-auto h-[60svh] max-h-[680px] w-auto"
                style={{ aspectRatio: "220 / 480" }}
              >
                <KinzaCan
                  flavor={f.name}
                  bodyColor={f.bodyColor}
                  topColor={f.topColor}
                  textColor={f.textColor}
                  highlight={f.highlight}
                />
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* ═══ STATS ═══ */}
      <section
        ref={statsRef}
        className="relative overflow-hidden bg-background py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs uppercase tracking-[0.32em] text-primary">
              {m.statsKicker}
            </span>
            <h2
              className="mt-4 text-foreground"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
              }}
            >
              {m.statsTitle}
            </h2>
            <p className="mt-6 text-balance text-lg text-muted-foreground sm:text-xl">
              {m.statsSubtitle}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {[
              { v: 8, suffix: "", label: m.statFlavors },
              { v: 250, suffix: " ml", label: m.statVolume },
              { v: 30, suffix: "", label: m.statPerCase },
              { v: 105, suffix: " kr", label: m.statPrice },
            ].map((s) => (
              <div
                key={s.label}
                className="kinza-stat-card group relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8"
              >
                <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_right,oklch(0.555_0.215_26/0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <p
                    className="text-foreground"
                    style={{
                      fontSize: "clamp(2.75rem, 6vw, 4.75rem)",
                      fontWeight: 800,
                      lineHeight: 1,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    <span
                      className="kinza-counter inline-block"
                      data-target={s.v}
                    >
                      0
                    </span>
                    <span className="text-primary">{s.suffix}</span>
                  </p>
                  <p className="mt-4 text-sm uppercase tracking-[0.22em] text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MARQUEE ═══ */}
      <section
        ref={marqueeRef}
        className="relative overflow-hidden border-y border-border bg-primary py-10 text-primary-foreground sm:py-14"
      >
        <div
          className="kinza-marquee-bg pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1736541282307-413d3a748fdc?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "overlay",
          }}
        />
        <div className="kinza-marquee-track flex gap-12 whitespace-nowrap will-change-transform">
          {[...flavors, ...flavors].map((f, i) => (
            <span
              key={`${f.slug}-${i}`}
              className="inline-flex items-center gap-12"
              style={{
                fontSize: "clamp(3rem, 9vw, 9rem)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              <span>KINZA · {f.name.toUpperCase()}</span>
              <span className="text-primary-foreground/40">★</span>
            </span>
          ))}
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section
        ref={ctaRef}
        className="relative overflow-hidden bg-foreground py-32 text-background sm:py-40"
      >
        <div className="pointer-events-none absolute inset-0 -z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,oklch(0.555_0.215_26/0.4),transparent_55%),radial-gradient(circle_at_75%_70%,oklch(0.86_0.155_78/0.3),transparent_55%)]" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 text-center">
          <span className="kinza-cta-line text-xs uppercase tracking-[0.4em] text-background/60">
            {m.ctaKicker}
          </span>
          <h2
            className="kinza-cta-line"
            style={{
              fontSize: "clamp(3rem, 10vw, 9rem)",
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
            }}
          >
            {m.ctaTitle}
            <br />
            <span className="text-primary">{m.ctaTitleFaded}</span>
          </h2>
          <p className="kinza-cta-line max-w-2xl text-balance text-lg text-background/75 sm:text-2xl">
            {m.ctaDescription}
          </p>
          <div className="kinza-cta-line flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Button
              size="lg"
              className="group h-14 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground hover:bg-primary/90 sm:h-16 sm:px-10"
              asChild
            >
              <Link href="/products">
                {m.ctaButton}
                <ArrowRight className="ms-2 size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 rounded-full border-background/30 bg-transparent px-8 text-base text-background hover:bg-background/10 hover:text-background sm:h-16 sm:px-10"
              asChild
            >
              <Link href="/contact">
                <Mail className="me-2 size-4" />
                {m.ctaContact}
              </Link>
            </Button>
          </div>
          <p className="kinza-cta-line text-xs uppercase tracking-[0.3em] text-background/50">
            {m.ctaFooterNote}
          </p>
        </div>
      </section>
    </div>
  );
}
