/** Shared pieces of the public website (mockup v22). */
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { publicStatus, type HouseStatus } from "@/lib/status";

export function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#EDEDCE" />
      <path d="M6 10.5l2.6 2.6L14.2 7" fill="none" stroke="#296374" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Plaque({ small }: { small?: boolean }) {
  return <span className={`plaque plaque--light${small ? " plaque--sm" : ""}`}>{siteConfig.logoText}</span>;
}

const brandWord = siteConfig.businessName.replace(siteConfig.logoText, "").trim();

/** House page header: back link + brand. */
export function BackNav() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="nav-back" href="/#houses">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All houses
        </Link>
        <Link className="nav-brand" href="/">
          <Plaque small />
          <span>{brandWord}</span>
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span className="brand">
          <Plaque />
          {brandWord}
        </span>
        {siteConfig.aboutLine}
        <br />
        <Link href="/login">Owner login</Link>
      </div>
    </footer>
  );
}

export function StatusBadge({ status }: { status: HouseStatus }) {
  const s = publicStatus(status);
  return <span className={`badge badge--${s.tone}`}>{s.label}</span>;
}

export const utilitiesLabel = { own: "Own meter", shared: "Shared utilities" } as const;
