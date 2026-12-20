/** Shared pieces of the public website (redesign v7). Styles: src/app/(site)/site.css */
import Link from "next/link";
import { Arrow } from "@/components/home-client";
import { messengerUrl, siteConfig } from "@/config/site";
import { publicStatus, type HouseStatus } from "@/lib/status";

const { location, photos } = siteConfig;

export function MessageButton({ label = "Message us", tone = "" }: { label?: string; tone?: string }) {
  return (
    <a className={`cta ${tone}`} href={messengerUrl()} target="_blank" rel="noopener noreferrer">
      {label}
      <i>
        <Arrow />
      </i>
    </a>
  );
}

/** Header for pages other than the home page: brand, back link, message button. */
export function SiteHeader() {
  return (
    <header className="hdr solo">
      <Link className="brand7" href="/">
        {siteConfig.businessName}
      </Link>
      <nav aria-label="Main">
        <Link className="lnk back7" href="/#houses">
          ← All houses
        </Link>
        <MessageButton />
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot7">
      <div className="w fcols">
        <div>
          <p className="fl">{siteConfig.hero.title}</p>
          <MessageButton />
        </div>
        <nav aria-label="Footer">
          <h3>Visit</h3>
          <Link className="lnk" href="/#houses">The houses</Link>
          <Link className="lnk" href="/#visit">Book a viewing</Link>
          <Link className="lnk" href="/#questions">Questions</Link>
        </nav>
        <div>
          <h3>Where</h3>
          <p>
            Near {location.nearLandmark}
            <br />
            {location.city}, {location.province}
          </p>
          <p>{siteConfig.aboutLine}</p>
        </div>
      </div>
      <div className="fword" aria-hidden="true">
        5A <em>Rentals</em>
      </div>
      <div className="fbase">
        <div className="w">
          <span>Stand-in photos: {photos.credit}</span>
          <Link className="lnk" href="/login">
            Owner login
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function StatusTag({ status }: { status: HouseStatus }) {
  return <span className={`stag ${status}`}>{publicStatus(status).label}</span>;
}

export const utilitiesLabel = { own: "Own meter", shared: "Shared utilities" } as const;
