import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { CitiesSearch } from "@/components/CitiesSearch";
import { PageHero } from "@/components/PageHero";
import { defaultOgImages } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Private Jet Charter Cities USA",
  description:
    "Search USA private jet charter cities—type New York, Miami, TEB, LAS, and more to open matching JetAeris city pages.",
  alternates: { canonical: "/charter" },
  openGraph: {
    title: "Private Jet Charter Cities USA",
    description:
      "City charter hubs with airports, nearby routes, and a clear path to a quote.",
    url: "/charter",
    images: [...defaultOgImages],
  },
};

export default function CharterIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Cities"
        title="Private jet charter by city—open the matching hub."
        body="Start typing a city name or airport code to filter the list. Each page covers airports, nearby routes, and a path to a quote."
        secondaryHref="/routes"
        secondaryLabel="Browse routes"
      />
      <section className="pb-20 md:pb-28">
        <div className="container">
          <Breadcrumbs items={[{ name: "Cities" }]} />
          <CitiesSearch />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
