import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { RoutesSearch } from "@/components/RoutesSearch";
import { defaultOgImages } from "@/lib/seo";

export const metadata: Metadata = {
  title: "USA Private Jet Routes",
  description:
    "Search USA private jet routes with JetAeris—type a city or airport to filter New York–Miami, LA–Vegas, Aspen, and more.",
  alternates: { canonical: "/routes" },
  openGraph: {
    title: "USA Private Jet Routes",
    description:
      "Browse private jet corridors with airports, block time, and planning cost bands.",
    url: "/routes",
    images: [...defaultOgImages],
  },
};

export default function RoutesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Routes"
        title="USA private jet routes—type to filter corridors."
        body="Start typing a city or airport code. Each route page covers airports, block time, aircraft fit, and FAQs."
        secondaryHref="/charter"
        secondaryLabel="Browse cities"
      />
      <section className="pb-20 md:pb-28">
        <div className="container">
          <Breadcrumbs items={[{ name: "Routes" }]} />
          <RoutesSearch />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
