import type { Metadata } from "next";
import {
  OffsideLanding,
  type FeaturedProduct,
} from "@/components/landing/offside/offside-landing";
import { createServerApiClient } from "@/lib/api/client";
import { getLocale } from "@/lib/locale";
import { getMessages } from "@/lib/i18n";
import { resolveMedia } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Offside Friends — Elevated essentials for off the pitch",
  description:
    "Offside Friends makes premium, minimal apparel with a quiet nod to football culture. Heavyweight organic cotton tees, hoodies and caps — made in small batches, shipped carbon-neutral.",
  keywords: [
    "Offside Friends",
    "elevated essentials",
    "minimal apparel",
    "football streetwear",
    "premium basics",
    "organic cotton tee",
    "heavyweight hoodie",
    "off-season edit",
    "SS26",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Offside Friends — Elevated essentials for off the pitch",
    description:
      "Premium, minimal apparel with a quiet nod to football culture. Made with friends, for friends.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/logo/main/pwa-512x512.png",
        width: 512,
        height: 512,
        alt: "Offside Friends — Elevated essentials",
      },
    ],
  },
};

interface ApiProduct {
  slug?: string | null;
  name?: string | null;
  category?: string | null;
  priceInUSD?: number | null;
  featured?: boolean | null;
  images?: unknown[] | null;
}

/** Fetch the live featured catalog so the landing reflects real, shoppable
 * products. Fails soft to an empty list if the store isn't seeded yet. */
async function getFeaturedProducts(locale: string): Promise<FeaturedProduct[]> {
  try {
    const api = await createServerApiClient();
    const { data } = await api.GET("/api/products", {
      params: {
        query: {
          locale,
          where: {
            and: [
              { _status: { equals: "published" } },
              { featured: { equals: true } },
            ],
          },
          sort: "-createdAt",
          depth: 1,
          limit: 8,
        },
      },
    });

    return ((data?.docs ?? []) as ApiProduct[])
      .map((p): FeaturedProduct | null => {
        const media = resolveMedia((p.images ?? [])[0]);
        if (!p.slug || !p.name || !media) return null;
        return {
          slug: p.slug,
          name: p.name,
          category: p.category ?? "",
          price: p.priceInUSD ?? 0,
          imageUrl: media.url,
          alt: media.alt || p.name,
        };
      })
      .filter((p): p is FeaturedProduct => p !== null);
  } catch {
    return [];
  }
}

export default async function Home() {
  const locale = await getLocale();
  const [m, f, featured] = await Promise.all([
    getMessages("home"),
    getMessages("footer"),
    getFeaturedProducts(locale),
  ]);

  return (
    <main id="main-content">
      <OffsideLanding
        messages={m}
        footer={f}
        featured={featured}
        locale={locale}
      />
    </main>
  );
}
