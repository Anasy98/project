import type { Metadata } from "next";
import { KinzaLanding } from "@/components/landing/kinza/kinza-landing";
import { getMessages } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Kinza Danmark — Eksklusiv sodavand til virksomheder",
  description:
    "Kinza sodavand i Danmark. Otte friske smage i 250 ml dåser, leveret direkte til din virksomhed. Cola, Orange, Blackcurrant, Lemon, Citrus, Pomegranate og mere.",
  keywords: [
    "Kinza",
    "Kinza sodavand",
    "Kinza Danmark",
    "sodavand til virksomheder",
    "Cola",
    "Orange sodavand",
    "Blackcurrant sodavand",
    "B2B drikkevarer",
    "drikkevareleverandør Danmark",
    "Kinza dåser",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kinza Danmark — Eksklusiv sodavand til virksomheder",
    description:
      "Otte friske Kinza-smage i 250 ml dåser. Bestil hele kasser direkte til din virksomhed.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/logo/main/pwa-512x512.png",
        width: 512,
        height: 512,
        alt: "Kinza — Eksklusiv sodavand i Danmark",
      },
    ],
  },
};

export default async function Home() {
  const m = await getMessages("home");

  return (
    <main id="main-content">
      <KinzaLanding messages={m} />
    </main>
  );
}
