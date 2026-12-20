import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Gallery } from "@/components/gallery";
import { Arrow } from "@/components/home-client";
import { InquiryForm } from "@/components/inquiry-form";
import { MessageButton, SiteFooter, SiteHeader, StatusTag, utilitiesLabel } from "@/components/site";
import { formatMoney } from "@/lib/money";
import { plural } from "@/lib/text";
import { getPublicHouse, getPublicHouses } from "@/server/public-data";
import "../../site.css";

export async function generateStaticParams() {
  return (await getPublicHouses()).map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/houses/[slug]">): Promise<Metadata> {
  const house = await getPublicHouse((await params).slug);
  return house ? { title: `${house.name}, ${formatMoney(house.monthlyRent)} a month` } : {};
}

export default function HousePage({ params }: PageProps<"/houses/[slug]">) {
  // The header renders instantly; the house (which depends on the URL) streams in behind Suspense.
  return (
    <div className="v7">
      <SiteHeader />
      <Suspense fallback={<main className="w hpage" aria-busy="true" />}>
        <House slug={params.then((p) => p.slug)} />
      </Suspense>
      <SiteFooter />
    </div>
  );
}

async function House({ slug }: { slug: Promise<string> }) {
  const house = await getPublicHouse(await slug);
  if (!house) notFound();
  const occupied = house.status === "occupied";
  const word = (n: number, w: string) => plural(n, w).replace(/^\d+ /, "");
  const facts = [
    { b: house.bedrooms, s: word(house.bedrooms, "bedroom") },
    { b: house.bathrooms, s: word(house.bathrooms, "bathroom") },
    ...(house.floorAreaSqm ? [{ b: `${house.floorAreaSqm} m²`, s: "floor area" }] : []),
    { b: utilitiesLabel[house.utilities].split(" ")[0], s: house.utilities === "own" ? "water + electric meter" : "water + electricity" },
  ];

  return (
    <>
      <main className="w hpage">
        <div>
          <Gallery photos={house.photos}>
            <StatusTag status={house.status} />
          </Gallery>
          <div className="hinfo">
            <p className="kick">{house.type}</p>
            <h1 className="t">
              {house.name.replace(/ House$/, "")} <em>House</em>
            </h1>
            <p className="hprice">
              <b>{formatMoney(house.monthlyRent)}</b> a month
            </p>
            {house.terms && <p className="hterms">{house.terms}</p>}
            <ul className="hfacts">
              {facts.map((f) => (
                <li key={f.s}>
                  <b>{f.b}</b>
                  <span>{f.s}</span>
                </li>
              ))}
            </ul>
            {house.features.length > 0 && (
              <>
                <h2 className="hh">What you get</h2>
                <ul className="hlist">
                  {house.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </>
            )}
            {house.description && <p className="hprose">{house.description}</p>}
            {house.mapUrl && (
              <p className="hprose">
                <a className="lnk gold7" href={house.mapUrl} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps
                </a>
              </p>
            )}
          </div>
        </div>
        <aside className="haside" id="book">
          <h2 className="hh">{occupied ? "Occupied right now" : <>Book a <em>viewing</em></>}</h2>
          <p className="hterms">{occupied ? "Leave your number and we'll tell you when it frees up." : "Free, no deposit to look."}</p>
          <InquiryForm slug={house.slug} occupied={occupied} />
        </aside>
      </main>
      <div className="bar7">
        <MessageButton label="Message" tone="line" />
        <a className="cta gold" href="#book">
          {occupied ? "Get notified" : "Book a viewing"}
          <i>
            <Arrow />
          </i>
        </a>
      </div>
    </>
  );
}
