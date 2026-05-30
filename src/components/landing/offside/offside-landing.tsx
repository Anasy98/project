"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Package,
  Truck,
  Users,
} from "lucide-react";
import Link from "@/components/Link/customLink";
import { Button } from "@/components/ui/button";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { NewsletterForm } from "@/components/newsletter/newsletter-form";
import { cn } from "@/lib/utils";
import type { Messages } from "@/lib/i18n";

/* Real apparel/editorial imagery sourced from Unsplash (whitelisted in
 * next.config.ts). Every shot is rendered grayscale by default and reveals its
 * colour on hover — the signature "elevated minimal lookbook" treatment. */
const uns = (id: string, w = 1100) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const HERO_IMAGE = "1485231183945-fffde7cc051e";
const MANIFESTO_IMAGE = "1509631179647-0177331693ae";

function EditorialImage({
  id,
  src,
  alt,
  sizes,
  priority,
  width = 1100,
  grayscale = true,
}: {
  id?: string;
  src?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  width?: number;
  grayscale?: boolean;
}) {
  return (
    <Image
      src={src ?? uns(id ?? "", width)}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn(
        "object-cover transition-all duration-700 ease-out group-hover:scale-[1.04]",
        grayscale && "grayscale group-hover:grayscale-0",
      )}
    />
  );
}

export interface FeaturedProduct {
  slug: string;
  name: string;
  category: string;
  /** Price in minor units (cents). */
  price: number;
  imageUrl: string;
  alt: string;
}

const localeMap: Record<string, string> = {
  en: "en-IE",
  ar: "ar",
  es: "es-ES",
};

function formatPrice(cents: number, locale: string): string {
  return new Intl.NumberFormat(localeMap[locale] ?? "en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function OffsideLanding({
  messages: m,
  footer: f,
  featured = [],
  locale = "en",
}: {
  messages: Messages<"home">;
  footer: Messages<"footer">;
  featured?: FeaturedProduct[];
  locale?: string;
}) {
  const looks = [
    {
      title: m.look1Title,
      meta: m.look1Meta,
      id: "1521572163474-6864f9cf17ab",
      slug: "heavyweight-tee-white",
    },
    {
      title: m.look2Title,
      meta: m.look2Meta,
      id: "1492288991661-058aa541ff43",
      slug: "essential-hoodie-grey",
    },
    {
      title: m.look3Title,
      meta: m.look3Meta,
      id: "1529139574466-a303027c1d8b",
      slug: "touchline-jacket-black",
    },
    {
      title: m.look4Title,
      meta: m.look4Meta,
      id: "1517841905240-472988babdf9",
      slug: "friends-crewneck-off-white",
    },
    {
      title: m.look5Title,
      meta: m.look5Meta,
      id: "1534215754734-18e55d13e346",
      slug: "matchday-cap-stone",
    },
  ];

  const values = [
    { icon: Leaf, title: m.value1Title, body: m.value1Body },
    { icon: Package, title: m.value2Title, body: m.value2Body },
    { icon: Truck, title: m.value3Title, body: m.value3Body },
    { icon: Users, title: m.value4Title, body: m.value4Body },
  ];

  return (
    <div className="relative bg-background">
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative mx-auto grid max-w-[1600px] grid-cols-1 items-stretch gap-px lg:min-h-[100svh] lg:grid-cols-[1.05fr_1fr]">
        {/* Text column */}
        <div className="flex flex-col justify-center px-5 pb-12 pt-28 sm:px-10 lg:px-16 lg:pb-16 lg:pt-32">
          <AnimateOnScroll direction="up">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              <span aria-hidden className="inline-block size-1.5 bg-accent" />
              {m.heroEyebrow}
            </span>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" delay={0.08}>
            <h1
              className="mt-6 font-sans font-semibold uppercase leading-[0.86] tracking-[-0.04em] text-foreground"
              style={{ fontSize: "clamp(3.25rem, 11vw, 9.5rem)" }}
            >
              <span className="block">{m.heroTitleTop}</span>
              <span className="block">
                {m.heroTitleBottom}
                <span className="text-accent">.</span>
              </span>
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" delay={0.16}>
            <p className="mt-7 max-w-md text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
              {m.heroLede}
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-none bg-accent px-7 text-sm font-medium uppercase tracking-wider text-accent-foreground shadow-[0_0_0_0_var(--accent)] transition-shadow hover:bg-accent hover:shadow-[0_8px_30px_-6px_var(--accent)]"
              >
                <Link href="/products">
                  {m.heroShop}
                  <ArrowRight className="ms-2 size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-none border-foreground/20 bg-transparent px-7 text-sm font-medium uppercase tracking-wider hover:bg-foreground hover:text-background"
              >
                <Link href="#lookbook">{m.heroLookbook}</Link>
              </Button>
            </div>
          </AnimateOnScroll>

          <div className="mt-12 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground lg:flex">
            <span className="h-px w-10 bg-foreground/30" />
            {m.heroScroll}
          </div>
        </div>

        {/* Image column */}
        <div className="group relative min-h-[70svh] overflow-hidden bg-muted lg:min-h-full">
          <EditorialImage
            id={HERO_IMAGE}
            alt={m.heroImageCaption}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            width={1400}
            grayscale={false}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
          <span className="absolute start-5 top-5 font-mono text-[11px] uppercase tracking-[0.3em] text-white/90 mix-blend-difference">
            {m.heroImageLabel}
          </span>
          <span className="absolute bottom-5 end-5 font-mono text-[11px] uppercase tracking-[0.3em] text-white/90 mix-blend-difference">
            {m.heroImageCaption}
          </span>
        </div>
      </section>

      {/* ═══════════════ MARQUEE ═══════════════ */}
      <section className="overflow-hidden border-y border-foreground bg-accent py-4 text-accent-foreground">
        <motion.div
          className="flex w-max gap-8 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, ease: "linear", repeat: Infinity }}
        >
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="flex items-center gap-8 text-sm font-medium uppercase tracking-[0.18em]"
                >
                  {m.marquee}
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 rounded-full bg-accent-foreground"
                  />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* ═══════════════ MANIFESTO ═══════════════ */}
      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-10 sm:py-28 lg:px-16 lg:py-36">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <AnimateOnScroll direction="up">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                {m.manifestoKicker}
              </span>
            </AnimateOnScroll>
            <AnimateOnScroll direction="up" delay={0.08}>
              <h2
                className="mt-5 font-sans font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
                style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)" }}
              >
                {m.manifestoTitle}
              </h2>
            </AnimateOnScroll>
            <AnimateOnScroll direction="up" delay={0.16}>
              <p className="mt-8 max-w-xl text-balance text-lg leading-relaxed text-muted-foreground">
                {m.manifestoBody}
              </p>
            </AnimateOnScroll>
            <AnimateOnScroll direction="up" delay={0.24}>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent-foreground"
              >
                {m.manifestoLink}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll direction="left" amount={0.3}>
            <div className="group relative aspect-[3/4] w-full overflow-hidden bg-muted">
              <EditorialImage
                id={MANIFESTO_IMAGE}
                alt={m.manifestoTitle}
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ═══════════════ LOOKBOOK ═══════════════ */}
      <section
        id="lookbook"
        className="scroll-mt-20 border-t border-border bg-secondary/40 px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                {m.lookbookKicker}
              </span>
              <h2
                className="mt-4 font-sans font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
                style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                {m.lookbookTitle}
              </h2>
            </div>
            <p className="max-w-sm text-balance text-sm leading-relaxed text-muted-foreground">
              {m.lookbookBody}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {looks.map((look, i) => (
              <AnimateOnScroll
                key={look.title}
                direction="up"
                delay={Math.min(i * 0.06, 0.24)}
                amount={0.15}
                className={cn(
                  "group relative block aspect-[3/4] overflow-hidden bg-muted",
                  i === 2 && "lg:col-span-2 lg:row-span-2 lg:aspect-auto",
                )}
              >
                <Link
                  href={`/products/${look.slug}`}
                  className="absolute inset-0"
                >
                  <EditorialImage
                    id={look.id}
                    alt={look.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    grayscale={i !== 2}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-white">
                        {look.title}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-white/70">
                        {look.meta}
                      </p>
                    </div>
                    <span className="grid size-8 shrink-0 place-items-center bg-accent text-accent-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <span className="absolute start-4 top-4 font-mono text-[11px] uppercase tracking-[0.3em] text-white/80 mix-blend-difference">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="group h-12 rounded-none border-foreground/20 bg-transparent px-8 text-sm font-medium uppercase tracking-wider hover:bg-foreground hover:text-background"
            >
              <Link href="/products">
                {m.lookbookCta}
                <ArrowRight className="ms-2 size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURED PRODUCTS ═══════════════ */}
      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              {m.shopKicker}
            </span>
            <h2
              className="mt-4 font-sans font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              {m.shopTitle}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              {m.shopBody}
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium uppercase tracking-wider text-foreground sm:self-end"
          >
            {m.shopCta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {featured.slice(0, 8).map((product, i) => (
            <AnimateOnScroll
              key={product.slug}
              direction="up"
              delay={Math.min(i * 0.06, 0.24)}
              amount={0.2}
            >
              <Link href={`/products/${product.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <EditorialImage
                    src={product.imageUrl}
                    alt={product.alt}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    grayscale={false}
                  />
                  {i < 2 && (
                    <span className="absolute start-3 top-3 bg-accent px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
                      {m.badgeNew}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold uppercase tracking-wide text-foreground">
                    {product.name}
                  </p>
                  <p className="shrink-0 font-mono text-sm tabular-nums text-foreground">
                    {formatPrice(product.price, locale)}
                  </p>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      {/* ═══════════════ VALUES ═══════════════ */}
      <section className="border-y border-border bg-secondary/40 px-5 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1600px]">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {m.valuesKicker}
          </span>
          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <AnimateOnScroll
                key={value.title}
                direction="up"
                delay={Math.min(i * 0.06, 0.18)}
                amount={0.3}
                className="bg-background"
              >
                <div className="flex h-full flex-col gap-4 p-7">
                  <value.icon
                    className="size-6 text-foreground"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.body}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FINAL CTA / NEWSLETTER ═══════════════ */}
      <section className="relative overflow-hidden bg-foreground px-5 py-24 text-background sm:px-10 sm:py-32 lg:px-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -end-24 size-[28rem] rounded-full bg-accent/15 blur-3xl"
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
          <AnimateOnScroll direction="up">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-background/60">
              {m.ctaKicker}
            </span>
          </AnimateOnScroll>
          <AnimateOnScroll direction="up" delay={0.08}>
            <h2
              className="mt-6 font-sans font-semibold uppercase leading-[0.92] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
            >
              {m.ctaTitle}
              <br />
              <span className="text-accent">{m.ctaTitleAccent}</span>
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll direction="up" delay={0.16}>
            <p className="mt-7 max-w-xl text-balance text-base leading-relaxed text-background/75 sm:text-lg">
              {m.ctaBody}
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" delay={0.24} className="mt-10 w-full">
            <div className="mx-auto w-full max-w-md">
              <NewsletterForm translations={f} />
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="up" delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-none bg-accent px-8 text-sm font-medium uppercase tracking-wider text-accent-foreground hover:bg-accent/90"
              >
                <Link href="/products">
                  {m.ctaButton}
                  <ArrowRight className="ms-2 size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </Link>
              </Button>
              <Link
                href="/contact"
                className="text-sm font-medium uppercase tracking-wider text-background/80 underline-offset-4 hover:text-background hover:underline"
              >
                {m.ctaContact}
              </Link>
            </div>
          </AnimateOnScroll>

          <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.3em] text-background/45">
            {m.ctaNote}
          </p>
        </div>
      </section>
    </div>
  );
}
